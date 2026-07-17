import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { db } from "@/db";
import { products } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "super_admin") return NextResponse.json({ success: false }, { status: 401 });

    try {
        const data = await db.select().from(products).orderBy(desc(products.createdAt));
        return NextResponse.json({ success: true, data });
    } catch (error) {
        return NextResponse.json({ success: false, message: "Error fetching products" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "super_admin") return NextResponse.json({ success: false }, { status: 401 });

    try {
        const body = await req.json();
        await db.insert(products).values({
            name: body.name,
            price: body.price,
            category: body.category,
            stock: body.stock,
        });
        return NextResponse.json({ success: true, message: "Product Added!" });
    } catch (error) {
        return NextResponse.json({ success: false, message: "Failed to add product" }, { status: 500 });
    }
}