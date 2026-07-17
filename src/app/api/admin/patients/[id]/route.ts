import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

// 🟢 GET: किसी एक (Single) मरीज का पूरा डेटा लाना
export async function GET(req: Request, { params }: { params: { ID: string } }) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "super_admin") {
        return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    try {
        const patientId = parseInt(params.ID);
        const patientData = await db.select().from(users).where(eq(users.id, patientId)).limit(1);

        if (patientData.length === 0) {
            return NextResponse.json({ success: false, message: "मरीज नहीं मिला!" }, { status: 404 });
        }

        // सुरक्षा के लिए पासवर्ड हटाकर बाकी डेटा भेजें
        const { password, ...safeData } = patientData[0];
        return NextResponse.json({ success: true, patient: safeData });
    } catch (error) {
        console.error("Error fetching single patient:", error);
        return NextResponse.json({ success: false, message: "Server Error" }, { status: 500 });
    }
}

// 🔴 DELETE: मरीज को डिलीट करना
export async function DELETE(req: Request, { params }: { params: { ID: string } }) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "super_admin") {
        return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    try {
        const patientId = parseInt(params.ID);
        await db.delete(users).where(eq(users.id, patientId));
        return NextResponse.json({ success: true, message: "मरीज का रिकॉर्ड डिलीट हो गया!" });
    } catch (error) {
        console.error("Error deleting patient:", error);
        return NextResponse.json({ success: false, message: "डिलीट करने में त्रुटि हुई।" }, { status: 500 });
    }
}