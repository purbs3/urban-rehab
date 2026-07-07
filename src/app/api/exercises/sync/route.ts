import { NextResponse } from "next/server";
import { db } from "@/db";
import { exercises } from "@/db/schema";
import clinicalData from "@/db/clinical-exercises.json";

export async function POST() {
    try {
        const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;
        const PLAYLIST_ID = process.env.CURATED_PLAYLIST_ID;

        let youtubeMetadata: Record<string, { thumb: string }> = {};

        // यदि YouTube API Key मौजूद है, तो डायनामिक थंबनेल फ़ेच करें
        if (YOUTUBE_API_KEY && PLAYLIST_ID) {
            const res = await fetch(
                `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=${PLAYLIST_ID}&key=${YOUTUBE_API_KEY}`
            );
            if (res.ok) {
                const data = await res.json();
                data.items?.forEach((item: any) => {
                    const vId = item.snippet?.resourceId?.videoId;
                    const thumb = item.snippet?.thumbnails?.high?.url || item.snippet?.thumbnails?.default?.url;
                    if (vId) youtubeMetadata[vId] = { thumb };
                });
            }
        }

        // JSON डेटा को डेटाबेस में पुश करें
        for (const ex of clinicalData) {
            const calculatedThumbnail = youtubeMetadata[ex.youtubeVideoId]?.thumb || `https://img.youtube.com/vi/${ex.youtubeVideoId}/hqdefault.jpg`;

            // Insert or Update logic (Upsert)
            await db.insert(exercises).values({
                exerciseCode: ex.code,
                name: ex.name,
                category: ex.category,
                bodyPart: ex.bodyPart,
                targetCondition: ex.targetCondition,
                difficulty: ex.difficulty,
                instructions: ex.instructions,
                defaultSets: ex.defaultSets,
                defaultReps: ex.defaultReps,
                youtubeVideoId: ex.youtubeVideoId,
                thumbnailUrl: calculatedThumbnail,
                points: 15,
            }).onConflictDoUpdate({
                target: exercises.exerciseCode,
                set: {
                    name: ex.name,
                    instructions: ex.instructions,
                    youtubeVideoId: ex.youtubeVideoId,
                    thumbnailUrl: calculatedThumbnail
                }
            });
        }

        return NextResponse.json({ success: true, message: "Clinical library synced perfectly!" });
    } catch (error) {
        console.error("Sync Error:", error);
        return NextResponse.json({ error: "Failed to sync clinical database" }, { status: 500 });
    }
}