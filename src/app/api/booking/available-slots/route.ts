import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
// import { appointments } from "@/db/schema"; // जब schema.ts में टेबल बन जाए तो इसे अनकमेंट कर दें
import { and, eq } from "drizzle-orm";

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get("date");
    const type = searchParams.get("type");

    if (!date || !type) {
        return NextResponse.json({ error: "Missing required parameters." }, { status: 400 });
    }

    try {
        // 🔴 असली डेटाबेस क्वेरी (Drizzle ORM) 🔴
        // यह डेटाबेस से उस दिन के सभी बुक हो चुके स्लॉट्स निकाल लेगा
        /*
        const bookedAppointments = await db
          .select({ time: appointments.scheduledTime })
          .from(appointments)
          .where(
            and(
              eq(appointments.scheduledDate, date),
              eq(appointments.status, "confirmed") // जो स्लॉट्स बुक हैं
            )
          );
        const bookedTimes = bookedAppointments.map(a => a.time);
        */

        // अभी टेस्टिंग के लिए हम मान रहे हैं कि कोई स्लॉट बुक नहीं है
        const bookedTimes: string[] = []; // जैसे अगर 10 बजे बुक होता तो ["10:00 AM"] आता

        // टाइम स्लॉट्स जनरेट करें (जो 'bookedTimes' में हैं, उन्हें available: false कर दें)
        const slots = {
            morning: [
                { time: "09:00 AM", available: !bookedTimes.includes("09:00 AM") },
                { time: "09:30 AM", available: type !== "home_visit" && !bookedTimes.includes("09:30 AM") }, // होम विजिट में 9:30 का स्लॉट नहीं देते
                { time: "10:00 AM", available: !bookedTimes.includes("10:00 AM") },
                { time: "11:00 AM", available: !bookedTimes.includes("11:00 AM") },
            ],
            afternoon: [
                { time: "12:00 PM", available: !bookedTimes.includes("12:00 PM") },
                { time: "01:30 PM", available: !bookedTimes.includes("01:30 PM") },
                { time: "02:00 PM", available: !bookedTimes.includes("02:00 PM") },
                { time: "03:00 PM", available: !bookedTimes.includes("03:00 PM") },
            ],
            evening: [
                { time: "04:30 PM", available: !bookedTimes.includes("04:30 PM") },
                { time: "05:00 PM", available: !bookedTimes.includes("05:00 PM") },
                { time: "06:00 PM", available: !bookedTimes.includes("06:00 PM") },
                { time: "07:00 PM", available: type === "video" && !bookedTimes.includes("07:00 PM") }, // 7 बजे सिर्फ ऑनलाइन कंसल्टेशन
            ]
        };

        return NextResponse.json({ success: true, date, type, slots }, { status: 200 });

    } catch (error) {
        console.error("Error fetching slots:", error);
        return NextResponse.json({ error: "Failed to fetch available slots." }, { status: 500 });
    }
}