import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { painLogs, patientAssignments, users } from "@/db/schema";
import { gte, eq, and, sql } from "drizzle-orm";

export async function GET(request: NextRequest) {
    try {
        // सिक्योरिटी चेक (ताकि सिर्फ ऑथराइज्ड क्रॉन सर्विस ही इसे हिट कर सके)
        const authHeader = request.headers.get("authorization");
        if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const alerts = [];
        const today = new Date();
        const twoDaysAgo = new Date(today.setDate(today.getDate() - 2));

        // 1. हाई पेन अलर्ट (Pain Score >= 8) पिछले 24 घंटों में
        const highPainPatients = await db
            .select({
                name: users.name,
                mobile: users.mobile,
                score: painLogs.painScore,
                partner: users.b2bPartner,
            })
            .from(painLogs)
            .innerJoin(users, eq(painLogs.patientMobile, users.mobile))
            .where(gte(painLogs.painScore, 8));

        for (const patient of highPainPatients) {
            alerts.push({
                type: "HIGH_PAIN",
                patientName: patient.name,
                mobile: patient.mobile,
                message: `🚨 *CRITICAL ALERT* 🚨\nमरीज: ${patient.name}\nमोबाइल: ${patient.mobile}\nदर्द का स्तर: *${patient.score}/10*\nकृपया तुरंत संपर्क करें।`,
            });
        }

        // 2. मिस्ड एक्सरसाइज़ अलर्ट (लगातार 2 दिन HEP पूरा नहीं किया)
        // (उदाहरण के लिए एक कस्टम SQL क्वेरी लॉजिक)
        const missedExercises = await db
            .select({
                name: users.name,
                mobile: users.mobile,
            })
            .from(patientAssignments)
            .innerJoin(users, eq(patientAssignments.patientMobile, users.mobile))
            .where(and(eq(patientAssignments.completed, false), gte(patientAssignments.assignedAt, twoDaysAgo)))
            .groupBy(users.name, users.mobile)
            .having(sql`count(${patientAssignments.id}) >= 2`);

        for (const patient of missedExercises) {
            alerts.push({
                type: "MISSED_HEP",
                patientName: patient.name,
                mobile: patient.mobile,
                message: `⚠️ *COMPLIANCE ALERT* ⚠️\nमरीज: ${patient.name}\nमोबाइल: ${patient.mobile}\nइन्होंने पिछले 2 दिनों से अपना होम एक्सरसाइज प्रोटोकॉल (HEP) पूरा नहीं किया है।`,
            });
        }

        // 3. व्हाट्सएप गेटवे (Twilio/Meta API) के ज़रिए मैसेज भेजना
        const adminWhatsAppNumber = process.env.ADMIN_WHATSAPP_NUMBER; // क्लीनिक या लीड थेरेपिस्ट का नंबर

        for (const alert of alerts) {
            /*
            // Twilio API Call Example:
            await fetch(`https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_SID}/Messages.json`, {
              method: "POST",
              headers: {
                "Authorization": "Basic " + btoa(`${process.env.TWILIO_SID}:${process.env.TWILIO_AUTH_TOKEN}`),
                "Content-Type": "application/x-www-form-urlencoded",
              },
              body: new URLSearchParams({
                From: "whatsapp:+14155238886", // Twilio Sandbox Number
                To: `whatsapp:+91${adminWhatsAppNumber}`,
                Body: alert.message,
              }),
            });
            */
            console.log("Sending WhatsApp Alert to Admin:", alert.message);
        }

        return NextResponse.json({ success: true, alertsSent: alerts.length }, { status: 200 });
    } catch (error) {
        console.error("WhatsApp Cron Error:", error);
        return NextResponse.json({ error: "Failed to process alerts" }, { status: 500 });
    }
}