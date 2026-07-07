import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const { appointmentId } = await request.json();

        // Daily.co API Call
        const response = await fetch("https://api.daily.co/v1/rooms", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.DAILY_API_KEY}`
            },
            body: JSON.stringify({
                name: `rehab-${appointmentId}-${Date.now()}`, // यूनीक रूम का नाम
                privacy: "private", // सिर्फ टोकन वाले लोग आ सकते हैं
                properties: {
                    exp: Math.floor(Date.now() / 1000) + 3600, // 1 घंटे बाद रूम एक्सपायर हो जाएगा
                    enable_chat: true,
                    enable_screenshare: true,
                }
            })
        });

        const roomData = await response.json();

        if (!response.ok) throw new Error(roomData.info);

        // TODO: इस roomData.url को अपने Database में appointment के साथ सेव करें
        // await db.update(appointments).set({ meetingUrl: roomData.url }).where(...)

        return NextResponse.json({ success: true, url: roomData.url }, { status: 200 });
    } catch (error) {
        console.error("Video Room Error:", error);
        return NextResponse.json({ error: "Failed to create Tele-Rehab room" }, { status: 500 });
    }
}