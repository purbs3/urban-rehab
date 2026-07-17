import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq, not, inArray, desc } from "drizzle-orm";
import bcrypt from "bcryptjs";

// 🟢 GET: टीम (Staff) की लिस्ट लाना
export async function GET(req: Request) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "super_admin") {
        return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    try {
        // हम उन यूज़र्स को ला रहे हैं जो 'patient' या 'partner' नहीं हैं (यानी जो स्टाफ हैं)
        const staffList = await db.select({
            id: users.id,
            name: users.name,
            mobile: users.mobile,
            role: users.role,
            createdAt: users.createdAt
        })
            .from(users)
            .where(not(inArray(users.role, ["patient", "partner"])))
            .orderBy(desc(users.createdAt));

        return NextResponse.json({ success: true, data: staffList });
    } catch (error) {
        console.error("Error fetching staff:", error);
        return NextResponse.json({ success: false, message: "Failed to fetch staff" }, { status: 500 });
    }
}

// 🟢 POST: नया स्टाफ जोड़ना
export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "super_admin") {
        return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const { name, mobile, password, role } = body;

        if (!name || !mobile || !password || !role) {
            return NextResponse.json({ success: false, message: "सभी फील्ड्स आवश्यक हैं!" }, { status: 400 });
        }

        // पासवर्ड को सिक्योर (Hash) करें
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // डेटाबेस में इन्सर्ट करें
        await db.insert(users).values({
            name,
            mobile,
            password: hashedPassword,
            role: role, // e.g., 'doctor', 'receptionist', 'manager'
            b2bPartner: null,
        });

        return NextResponse.json({ success: true, message: "स्टाफ सफलतापूर्वक जुड़ गया!" });
    } catch (error: any) {
        console.error("Error adding staff:", error);
        if (error.code === '23505') {
            return NextResponse.json({ success: false, message: "यह मोबाइल नंबर पहले से रजिस्टर्ड है!" }, { status: 400 });
        }
        return NextResponse.json({ success: false, message: "स्टाफ जोड़ने में त्रुटि हुई।" }, { status: 500 });
    }
}

// 🔴 DELETE: स्टाफ को हटाना
export async function DELETE(req: Request) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "super_admin") return NextResponse.json({ success: false }, { status: 401 });

    try {
        const { searchParams } = new URL(req.url);
        const staffId = searchParams.get("id");

        if (!staffId) return NextResponse.json({ success: false, message: "ID is required" }, { status: 400 });

        await db.delete(users).where(eq(users.id, parseInt(staffId)));
        return NextResponse.json({ success: true, message: "स्टाफ का एक्सेस हटा दिया गया।" });
    } catch (error) {
        return NextResponse.json({ success: false, message: "Delete failed" }, { status: 500 });
    }
}