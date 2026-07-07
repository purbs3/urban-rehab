import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users, painLogs } from "@/db/schema";
import { eq, and, sql } from "drizzle-orm";

export async function GET(request: NextRequest) {
    try {
        // 1. केवल 'turf_arena' से जुड़े एथलीटों का कुल काउंट और एवरेज रिकवरी रेट
        const stats = await db
            .select({
                totalAthletes: sql<number>`count(distinct ${users.id})`,
                avgPainScore: sql<number>`round(avg(${painLogs.painScore})::numeric, 1)`,
            })
            .from(users)
            .leftJoin(painLogs, eq(users.mobile, painLogs.patientMobile))
            .where(and(eq(users.role, "patient"), eq(users.b2bPartner, "turf_arena")));

        // 2. पिछले 7 दिनों का पेन ट्रेंड (Graph के लिए डेटा)[cite: 1]
        const dailyTrend = await db
            .select({
                day: sql<string>`to_char(${painLogs.loggedAt}, 'Mon DD')`,
                avgScore: sql<number>`round(avg(${painLogs.painScore})::numeric, 1)`,
            })
            .from(painLogs)
            .innerJoin(users, eq(painLogs.patientMobile, users.mobile))
            .where(eq(users.b2bPartner, "turf_arena"))
            .groupBy(sql`to_char(${painLogs.loggedAt}, 'Mon DD'), ${painLogs.loggedAt}`)
            .orderBy(sql`${painLogs.loggedAt}`)
            .limit(7);

        return NextResponse.json({
            success: true,
            summary: stats[0] || { totalAthletes: 0, avgPainScore: 0 },
            trend: dailyTrend || [],
        }, { status: 200 });
    } catch (error) {
        console.error("Turf Arena Analytics Error:", error);
        return NextResponse.json({ error: "एनालिटिक्स डेटा लोड करने में विफलता।" }, { status: 500 });
    }
}