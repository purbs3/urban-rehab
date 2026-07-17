import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { db } from "@/db";
import { payments } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "super_admin") return NextResponse.json({ success: false }, { status: 401 });

    try {
        const data = await db.select().from(payments).orderBy(desc(payments.createdAt));
        return NextResponse.json({ success: true, data });
    } catch (error) {
        return NextResponse.json({ success: false }, { status: 500 });
    }
}