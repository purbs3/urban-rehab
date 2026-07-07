import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const { name, phone, condition } = await request.json();

        // 1. डेटाबेस में लीड सेव करें (Drizzle ORM)
        // await db.insert(leads).values({ name, phone, condition, campaignStep: 1 });

        // 2. Meta WhatsApp API पेलोड (Day 1: Welcome & Guide)
        const whatsappPayload = {
            messaging_product: "whatsapp",
            to: `91${phone}`, // भारत के लिए, इटली के लिए '39' डायनामिक करेंगे
            type: "template",
            template: {
                name: "urban_rehab_welcome", // WhatsApp डैशबोर्ड में अप्रूव्ड टेम्पलेट
                language: { code: "en" },
                components: [
                    {
                        type: "body",
                        parameters: [
                            { type: "text", text: name },
                            { type: "text", text: condition || "Pain Relief" }
                        ]
                    }
                ]
            }
        };

        // 3. WhatsApp को रिक्वेस्ट भेजना
        /*
        await fetch(`https://graph.facebook.com/v17.0/${process.env.WHATSAPP_PHONE_ID}/messages`, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify(whatsappPayload)
        });
        */

        console.log(`WhatsApp Campaign Started for ${name} (${phone})`);

        return NextResponse.json({ success: true, message: "15-Day Recovery Drip Started!" }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: "Failed to start WhatsApp campaign" }, { status: 500 });
    }
}