import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { exercises } from "@/db/schema";
import { eq } from "drizzle-orm";

// GET — list all custom exercises
export async function GET() {
  try {
    const rows = await db.select().from(exercises).where(eq(exercises.source, "custom")).orderBy(exercises.createdAt);
    return NextResponse.json({ exercises: rows });
  } catch (error) {
    console.error("Custom exercises fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch exercises" }, { status: 500 });
  }
}

// POST — create a new custom exercise
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, category, bodyPart, difficulty, sets, reps, duration, videoUrl, thumbnailUrl, targetCondition, points } = body;

    if (!name || !category) {
      return NextResponse.json({ error: "Name and category are required." }, { status: 400 });
    }

    const [newExercise] = await db
      .insert(exercises)
      .values({
        name,
        description: description || null,
        category,
        bodyPart: bodyPart || null,
        difficulty: difficulty || "medium",
        sets: sets || null,
        reps: reps || null,
        duration: duration || 120,
        videoUrl: videoUrl || null,
        thumbnailUrl: thumbnailUrl || null,
        targetCondition: targetCondition || null,
        points: points || 15,
        source: "custom",
      })
      .returning();

    return NextResponse.json({ success: true, exercise: newExercise }, { status: 201 });
  } catch (error) {
    console.error("Custom exercise create error:", error);
    return NextResponse.json({ error: "Failed to create exercise" }, { status: 500 });
  }
}
