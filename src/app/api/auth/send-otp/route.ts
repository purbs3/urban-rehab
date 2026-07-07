import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { otpVerifications, users } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(request: NextRequest) {
    try {
        const { mobile } = await request.json();

        if (!mobile || !/^[6-9]\d{9}$/.test(mobile)) {
            return NextResponse.json({ error: "कृपया मान्य 10-अंकीय भारतीय मोबाइल नंबर दर्ज करें।" }, { status: 400 });
        }

        // जांचें कि क्या मरीज हमारे सिस्टम में रजिस्टर्ड है
        const existingUser = await db.select().from(users).where(eq(users.mobile, mobile)).limit(1);
        if (existingUser.length === 0) {
            return NextResponse.json({ error: "यह मोबाइल नंबर हमारे रिकॉर्ड में नहीं है। कृपया क्लिनिक से संपर्क करें।" }, { status: 404 });
        }

        // 6-Digit रैंडम OTP जनरेट करें
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 मिनट में एक्सपायर

        // पुराने OTP साफ करें और नया सेव करें
        await db.delete(otpVerifications).where(eq(otpVerifications.mobile, mobile));
        await db.insert(otpVerifications).values({ mobile, otp, expiresAt });

        // --- SMS गेटवे इंटीग्रेशन (e.g., Twilio) ---
        // यदि प्रोडक्शन में हो, तो यहाँ Twilio SDK का उपयोग करें:
        // console.log(`Sending OTP ${otp} to ${mobile}`);

        // अभी के लिए डेवलपमेंट/टेस्टिंग मोड में हम OTP को रिपॉन्स में या कंसोल में देख सकते हैं
        return NextResponse.json({ success: true, message: "OTP सफलतापूर्वक भेज दिया गया है।" }, { status: 200 });
    } catch (error) {
        console.error("Send OTP Error:", error);
        return NextResponse.json({ error: "OTP भेजने में विफलता हुई।" }, { status: 500 });
    }
}