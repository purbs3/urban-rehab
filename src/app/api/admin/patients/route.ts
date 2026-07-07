import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users, subscriptions } from "@/db/schema";
import { eq, and } from "drizzle-orm";

// ─── GET: सभी मरीजों की लिस्ट या B2B पार्टनर के आधार पर फ़िल्टर ───
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const b2bPartner = searchParams.get("b2bPartner"); // e.g., 'turf_arena'

        let patientsQuery = db.select().from(users).where(eq(users.role, "patient"));

        // यदि B2B पार्टनर फ़िल्टर मौजूद है, तो केवल उनके मरीजों/एथलीट्स को दिखाएं
        if (b2bPartner) {
            patientsQuery = db
                .select()
                .from(users)
                .where(and(eq(users.role, "patient"), eq(users.b2bPartner, b2bPartner)));
        }

        const patientsList = await patientsQuery;
        return NextResponse.json({ success: true, patients: patientsList }, { status: 200 });
    } catch (error) {
        console.error("Fetch Patients Error:", error);
        return NextResponse.json({ error: "मरीजों की सूची लोड करने में विफल।" }, { status: 500 });
    }
}

// ─── POST: नए मरीज का प्रोफाइल क्लिनिक साइड से रजिस्टर करना ───
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, mobile, b2bPartner, plan, billingCycle } = body;

        if (!name || !mobile) {
            return NextResponse.json({ error: "नाम और मोबाइल नंबर अनिवार्य हैं।" }, { status: 400 });
        }

        if (!/^[6-9]\d{9}$/.test(mobile)) {
            return NextResponse.json({ error: "कृपया मान्य 10-अंकीय मोबाइल नंबर दर्ज करें।" }, { status: 400 });
        }

        // 1. यूजर टेबल में मरीज को इंसर्ट करें
        const [newPatient] = await db
            .insert(users)
            .values({
                name,
                mobile,
                role: "patient",
                b2bPartner: b2bPartner || null,
            })
            .returning();

        // 2. यदि एडमिन ने तुरंत कोई अर्बन केयर+ प्लान असाइन किया है, तो सब्सक्रिप्शन एक्टिवेट करें
        if (plan && billingCycle) {
            const durationDays = billingCycle === "yearly" ? 365 : 30;
            const endDate = new Date();
            endDate.setDate(endDate.getDate() + durationDays);

            await db.insert(subscriptions).values({
                userId: newPatient.id.toString(),
                plan, // basic, pro, family
                billingCycle, // monthly, yearly
                status: "active",
                endDate: endDate,
            });
        }

        return NextResponse.json(
            { success: true, message: "मरीज का प्रोफाइल और सब्सक्रिप्शन सफलतापूर्वक एक्टिवेट हो गया है!", patient: newPatient },
            { status: 201 }
        );
    } catch (error: any) {
        console.error("Create Patient Error:", error);
        if (error.code === "23505") { // Unique constraint violation for mobile
            return NextResponse.json({ error: "यह मोबाइल नंबर पहले से ही रजिस्टर्ड है।" }, { status: 400 });
        }
        return NextResponse.json({ error: "मरीज का प्रोफाइल बनाने में विफलता हुई।" }, { status: 500 });
    }
}