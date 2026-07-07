import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { leads } from "@/db/schema";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, mobile, mode } = body;

    if (!name || !mobile || !mode) {
      return NextResponse.json(
        { error: "Name, mobile, and mode are required." },
        { status: 400 }
      );
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    const validModes = ["home_visit", "clinic", "video", "whatsapp_guide"];
    if (!validModes.includes(mode)) {
      return NextResponse.json(
        { error: "Invalid consultation mode." },
        { status: 400 }
      );
    }

    const [newLead] = await db
      .insert(leads)
      .values({ name, mobile, mode })
      .returning();

    return NextResponse.json(
      { success: true, message: "We'll call you back within 5 minutes!", lead: newLead },
      { status: 201 }
    );
  } catch (error) {
    console.error("Lead submission error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
