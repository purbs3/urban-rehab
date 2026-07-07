import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { patientAssignments } from "@/db/schema";

// POST — Assign a localized clinical rehab exercise to a patient's program
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { patientMobile, exerciseId, dayOfPlan, customSets, customReps } = body;

    // 1. बेसिक वैलिडेशन
    if (!patientMobile || !exerciseId) {
      return NextResponse.json(
        { error: "Patient mobile number and Exercise ID are strictly required." },
        { status: 400 }
      );
    }

    // 2. भारतीय मोबाइल नंबर फॉर्मेट वैलिडेशन
    if (!/^[6-9]\d{9}$/.test(patientMobile)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    // 3. नए क्लीनिकल स्कीमा के मुताबिक डेटाबेस में असाइनमेंट दर्ज करना
    const [assignment] = await db
      .insert(patientAssignments)
      .values({
        patientMobile,
        exerciseId: parseInt(exerciseId), // सुनिश्चित करें कि यह इंटीजर हो
        dayOfPlan: dayOfPlan ? parseInt(dayOfPlan) : 1,
        customSets: customSets ? parseInt(customSets) : 3, // थेरेपिस्ट द्वारा कस्टमाइज्ड या डिफॉल्ट 3
        customReps: customReps ? parseInt(customReps) : 10, // थेरेपिस्ट द्वारा कस्टमाइज्ड या डिफॉल्ट 10
      })
      .returning();

    return NextResponse.json(
      {
        success: true,
        message: "Clinical protocol successfully broadcasted to patient dashboard!",
        assignment
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Clinical Assignment Error:", error);
    return NextResponse.json(
      { error: "Failed to allocate clinical exercise to the patient." },
      { status: 500 }
    );
  }
}