import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
// import { appointments } from "@/db/schema"; // जब schema.ts में टेबल बन जाए तो इसे अनकमेंट कर दें

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // 1. पेलोड वैलिडेशन (कोई फील्ड खाली तो नहीं है?)
        if (!body.name || !body.mobile || !body.selectedDate || !body.selectedTime) {
            return NextResponse.json({ error: "Incomplete booking payload." }, { status: 400 });
        }

        // 2. एक यूनिक ट्रैकिंग/ऑर्डर ID जनरेट करें (जो पेमेंट और इनवॉइस में काम आएगी)
        const trackingId = `UR-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

        // 3. 🔴 डेटाबेस में बुकिंग सेव करें (Drizzle ORM) 🔴
        /*
        await db.insert(appointments).values({
          trackingId: trackingId,
          patientName: body.name,
          mobile: body.mobile,
          age: parseInt(body.age) || null,
          gender: body.gender || null,
          complaint: body.complaint || null,
          painScale: body.painScale || 5,
          mode: body.mode,
          locationDetails: body.locationDetails || null,
          scheduledDate: body.selectedDate,
          scheduledTime: body.selectedTime,
          status: "payment_pending", // पेमेंट होने के बाद इसे 'confirmed' कर देंगे
        });
        */

        // कंसोल में प्रिंट करके चेक करें (डेवलपमेंट के लिए)
        console.log("New Booking Intent Saved:", {
            trackingId,
            name: body.name,
            schedule: `${body.selectedDate} at ${body.selectedTime}`,
            mode: body.mode
        });

        // 4. सफलता का रिस्पॉन्स भेजें
        return NextResponse.json({
            success: true,
            message: "Booking intent created. Proceeding to payment.",
            trackingId
        }, { status: 200 });

    } catch (error) {
        console.error("Booking Intent Error:", error);
        return NextResponse.json({ error: "Failed to initialize booking in database." }, { status: 500 });
    }
}