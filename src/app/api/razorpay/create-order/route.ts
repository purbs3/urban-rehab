import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";

// 🟢 बिल्ड फेलियर रोकने के लिए Keys की मौजूदगी चेक करें
const getRazorpayInstance = () => {
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
        return null; // बिल्ड के दौरान null देगा, क्रैश नहीं करेगा
    }
    return new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
};

export async function POST(request: NextRequest) {
    try {
        const razorpay = getRazorpayInstance();

        // अगर Keys नहीं हैं, तो सर्वर एरर दिखाएं
        if (!razorpay) {
            return NextResponse.json(
                { success: false, error: "Razorpay credentials not configured" },
                { status: 500 }
            );
        }

        const { amount, receipt } = await request.json();

        const options = {
            amount: amount * 100, // पैसे (paise) में कन्वर्ट किया
            currency: "INR",
            receipt: receipt || `receipt_${Date.now()}`,
            payment_capture: 1,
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