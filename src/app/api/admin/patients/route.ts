import { and, eq } from "drizzle-orm";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { db } from "@/db";
import { subscriptions, users } from "@/db/schema";

const patientFields = {
  id: users.id,
  name: users.name,
  mobile: users.mobile,
  role: users.role,
  b2bPartner: users.b2bPartner,
  createdAt: users.createdAt,
};

const plans = new Set(["basic", "pro", "family"]);
const billingCycles = new Set(["monthly", "yearly"]);

function json(data: object, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
}

async function checkAdminAccess() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return json({ error: "कृपया पहले लॉगिन करें।" }, 401);
  }

  if (session.user.role !== "super_admin") {
    return json({ error: "इस काम के लिए एडमिन एक्सेस चाहिए।" }, 403);
  }

  return null;
}

export async function GET(request: NextRequest) {
  try {
    const denied = await checkAdminAccess();
    if (denied) return denied;

    const b2bPartner = request.nextUrl.searchParams
      .get("b2bPartner")
      ?.trim();

    const patients = await db
      .select(patientFields)
      .from(users)
      .where(
        and(
          eq(users.role, "patient"),
          b2bPartner ? eq(users.b2bPartner, b2bPartner) : undefined,
        ),
      );

    return json({ success: true, patients });
  } catch {
    console.error("Admin patient list failed");
    return json({ error: "मरीजों की सूची लोड करने में विफल।" }, 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const denied = await checkAdminAccess();
    if (denied) return denied;

    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return json({ error: "मरीज की जानकारी सही फॉर्मेट में भेजें।" }, 400);
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const mobile = typeof body.mobile === "string" ? body.mobile.trim() : "";
    const b2bPartner =
      typeof body.b2bPartner === "string"
        ? body.b2bPartner.trim() || null
        : null;

    const plan = body.plan ?? null;
    const billingCycle = body.billingCycle ?? null;

    if (!name || name.length > 255) {
      return json({ error: "कृपया मरीज का मान्य नाम दर्ज करें।" }, 400);
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return json({ error: "कृपया मान्य 10-अंकीय मोबाइल नंबर दर्ज करें।" }, 400);
    }

    if (b2bPartner && b2bPartner.length > 100) {
      return json({ error: "पार्टनर का नाम बहुत लंबा है।" }, 400);
    }

    if (
      plan !== null &&
      (typeof plan !== "string" ||
        !plans.has(plan) ||
        typeof billingCycle !== "string" ||
        !billingCycles.has(billingCycle))
    ) {
      return json({ error: "कृपया मान्य Care+ प्लान और बिलिंग अवधि चुनें।" }, 400);
    }

    const patient = await db.transaction(async (tx) => {
      const [newPatient] = await tx
        .insert(users)
        .values({ name, mobile, role: "patient", b2bPartner })
        .returning(patientFields);

      if (typeof plan === "string" && typeof billingCycle === "string") {
        const endDate = new Date();
        endDate.setDate(
          endDate.getDate() + (billingCycle === "yearly" ? 365 : 30),
        );

        await tx.insert(subscriptions).values({
          userId: String(newPatient.id),
          plan,
          billingCycle,
          status: "active",
          endDate,
        });
      }

      return newPatient;
    });

    return json(
      {
        success: true,
        message: plan
          ? "मरीज का प्रोफाइल और Care+ सदस्यता सफलतापूर्वक बन गई।"
          : "मरीज का प्रोफाइल सफलतापूर्वक बन गया।",
        patient,
      },
      201,
    );
  } catch (error) {
    const cause = error instanceof Error ? error.cause : undefined;
    const isDuplicate = [error, cause].some(
      (value) =>
        typeof value === "object" &&
        value !== null &&
        "code" in value &&
        value.code === "23505",
    );

    if (isDuplicate) {
      return json({ error: "यह मोबाइल नंबर पहले से रजिस्टर्ड है।" }, 400);
    }

    console.error("Admin patient registration failed");
    return json({ error: "मरीज का प्रोफाइल बनाने में विफलता हुई।" }, 500);
  }
}
