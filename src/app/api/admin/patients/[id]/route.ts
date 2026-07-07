import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

// ─── PUT: मरीज का प्रोफाइल या B2B स्टेटस अपडेट करना ───
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> } // 🟢 Promise जोड़ा गया
) {
    try {
        const body = await request.json();
        const { name, mobile, b2bPartner } = body;

        // 🟢 Params को await किया गया (Next.js 15 का नियम)
        const resolvedParams = await params;
        const patientId = parseInt(resolvedParams.id);

        if (isNaN(patientId)) {
            return NextResponse.json({ error: "अमान्य मरीज आईडी।" }, { status: 400 });
        }

        const [updatedPatient] = await db
            .update(users)
            .set({
                name,
                mobile,
                b2bPartner: b2bPartner || null,
            })
            .where(eq(users.id, patientId))
            .returning();

        return NextResponse.json({ success: true, message: "प्रोफाइल सफलतापूर्वक अपडेट हो गया है।", patient: updatedPatient }, { status: 200 });
    } catch (error) {
        console.error("Update Patient Error:", error);
        return NextResponse.json({ error: "अपडेट करने में तकनीकी खराबी आई।" }, { status: 500 });
    }
}

// ─── DELETE: मरीज का रिकॉर्ड हटाना (Cascade से असाइनमेंट भी हट जाएंगे) ───
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> } // 🟢 Promise जोड़ा गया
) {
    try {
        // 🟢 Params को await किया गया
        const resolvedParams = await params;
        const patientId = parseInt(resolvedParams.id);

        if (isNaN(patientId)) {
            return NextResponse.json({ error: "अमान्य मरीज आईडी।" }, { status: 400 });
        }

        await db.delete(users).where(eq(users.id, patientId));

        return NextResponse.json({ success: true, message: "मरीज का रिकॉर्ड सिस्टम से हटा दिया गया है।" }, { status: 200 });
    } catch (error) {
        console.error("Delete Patient Error:", error);
        return NextResponse.json({ error: "रिकॉर्ड हटाने में विफलता हुई।" }, { status: 500 });
    }
}