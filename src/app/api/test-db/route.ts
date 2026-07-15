import { db } from "@/db"; // अपना पाथ सही रखें
import { sql } from "drizzle-orm";

export async function GET() {
    try {
        // यह चेक करेगा कि पूल कनेक्ट हो पा रहा है या नहीं
        const client = await db.$client.connect();
        await client.query('SELECT 1');
        client.release();

        return Response.json({ success: true, message: "Connected!" });
    } catch (error: any) {
        // यहाँ हमें वो एरर दिखेगा जो छुपा हुआ है
        return Response.json({
            success: false,
            message: "Connection failed",
            error: error.message, // यहाँ असली एरर दिखेगा (जैसे 'password authentication failed' या 'timeout')
            stack: error.stack
        });
    }
}