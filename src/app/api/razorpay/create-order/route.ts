import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(request: NextRequest) {
    try {
        const { amount, receipt } = await request.json();

        // Razorpay हमेशा पैसे को 'पैसे' (paise) में लेता है, इसलिए रुपये को 100 से गुणा करना होता है
        const options = {
            amount: amount * 100,
            currency: "INR",
            receipt: receipt || `receipt_${Date.now()}`,
            payment_capture: 1, // 1 का मतलब है ऑटोमैटिक पेमेंट कैप्चर
        };

        const order = await razorpay.orders.create(options);

        return NextResponse.json({ success: true, order }, { status: 200 });
    } catch (error) {
        console.error("Razorpay Order Error:", error);
        return NextResponse.json(
            { success: false, error: "Payment gateway error" },
            { status: 500 }
        );
    }
}