import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { painLogs } from "@/db/schema";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { patientMobile, painScore } = body;

        // वैलिडेशन
        if (!patientMobile || painScore === undefined) {
            return NextResponse.json(
                { error: "मरीज का मोबाइल नंबर और पेन स्कोर आवश्यक हैं।" },
                { status: 400 }
            );
        }

        const score = parseInt(painScore);
        if (isNaN(score) || score < 1 || score > 10) {
            return NextResponse.json(
                { error: "पेन स्कोर 1 से 10 के बीच होना चाहिए।" },
                { status: 400 }
            );
        }

        // डेटाबेस में लॉग सेव करना
        const [newLog] = await db
            .insert(painLogs)
            .values({
                patientMobile,
                painScore: score,
            })
            .returning();

        return NextResponse.json(
            { success: true, message: "Pain score logged successfully!", log: newLog },
            { status: 201 }
        );
    } catch (error) {
        console.error("Pain Log API Error:", error);
        return NextResponse.json({ error: "सर्वर एरर: दर्द का स्कोर सेव नहीं हो सका।" }, { status: 500 });
    }
}