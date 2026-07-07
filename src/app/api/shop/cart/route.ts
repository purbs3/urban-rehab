import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { cartItems, products } from "@/db/schema";
import { and, eq } from "drizzle-orm";

// ─── 1. GET: मरीज की कार्ट डिटेल्स और प्रोडक्ट इंफो फेच करना ───
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const sessionId = searchParams.get("sessionId"); // मरीज का यूनिक सेशन या मोबाइल नंबर

        if (!sessionId) {
            return NextResponse.json({ error: "Session ID आवश्यक है।" }, { status: 400 });
        }

        // कार्ट आइटम्स को प्रोडक्ट्स टेबल के साथ जॉइन (Join) करके डेटा निकालना
        const currentCart = await db
            .select({
                cartItemId: cartItems.id,
                quantity: cartItems.quantity,
                product: {
                    id: products.id,
                    name: products.name,
                    price: products.price,
                    imageUrl: products.imageUrl,
                    stock: products.stock,
                },
            })
            .from(cartItems)
            .innerJoin(products, eq(cartItems.productId, products.id))
            .where(eq(cartItems.sessionId, sessionId));

        return NextResponse.json({ success: true, cart: currentCart }, { status: 200 });
    } catch (error) {
        console.error("Fetch Cart Error:", error);
        return NextResponse.json({ error: "कार्ट लोड करने में विफलता हुई।" }, { status: 500 });
    }
}

// ─── 2. POST: कार्ट में आइटम जोड़ना या क्वांटिटी अपडेट करना ───
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { sessionId, productId, quantity } = body;

        if (!sessionId || !productId) {
            return NextResponse.json({ error: "Session ID और Product ID अनिवार्य हैं।" }, { status: 400 });
        }

        const qty = quantity || 1;

        // चेक करें कि क्या यह प्रोडक्ट इस मरीज की कार्ट में पहले से है
        const existingItem = await db
            .select()
            .from(cartItems)
            .where(and(eq(cartItems.sessionId, sessionId), eq(cartItems.productId, productId)))
            .limit(1);

        if (existingItem.length > 0) {
            // यदि पहले से है, तो क्वांटिटी बढ़ा दें
            const updatedItem = await db
                .update(cartItems)
                .set({ quantity: existingItem[0].quantity + qty })
                .where(eq(cartItems.id, existingItem[0].id))
                .returning();

            return NextResponse.json({ success: true, message: "कार्ट अपडेट हो गई है।", item: updatedItem[0] });
        } else {
            // यदि नया आइटम है, तो इंसर्ट करें
            const [newItem] = await db
                .insert(cartItems)
                .values({
                    sessionId,
                    productId,
                    quantity: qty,
                })
                .returning();

            return NextResponse.json({ success: true, message: "प्रोडक्ट कार्ट में जोड़ दिया गया है।", item: newItem }, { status: 201 });
        }
    } catch (error) {
        console.error("Add to Cart Error:", error);
        return NextResponse.json({ error: "कार्ट में आइटम जोड़ने में विफलता हुई।" }, { status: 500 });
    }
}

// ─── 3. DELETE: कार्ट से आइटम हटाना ───
export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const cartItemId = searchParams.get("cartItemId");

        if (!cartItemId) {
            return NextResponse.json({ error: "Cart Item ID आवश्यक है।" }, { status: 400 });
        }

        await db.delete(cartItems).where(eq(cartItems.id, parseInt(cartItemId)));

        return NextResponse.json({ success: true, message: " item सफलतापूर्वक कार्ट से हटा दिया गया है।" }, { status: 200 });
    } catch (error) {
        console.error("Delete Cart Item Error:", error);
        return NextResponse.json({ error: "कार्ट से आइटम हटाने में विफलता हुई।" }, { status: 500 });
    }
}