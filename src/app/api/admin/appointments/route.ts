import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { db } from "@/db";
import { appointments, payments } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

// 🟢 GET: एडमिन पैनल में सारे अपॉइंटमेंट्स और पेमेंट्स दिखाने के लिए
export async function GET(req: Request) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "super_admin") {
        return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    try {
        // Appointments और Payments टेबल को जोड़कर (Join) डेटा ला रहे हैं
        const appointmentsData = await db.select({
            id: appointments.id,
            mobile: appointments.mobile,
            mode: appointments.mode,
            date: appointments.appointmentDate,
            time: appointments.appointmentTime,
            status: appointments.status,
            location: appointments.locationDetails,
            createdAt: appointments.createdAt,
            paymentId: payments.id,
            amount: payments.amount,
            paymentStatus: payments.paymentStatus,
        })
            .from(appointments)
            .leftJoin(payments, eq(appointments.id, payments.appointmentId))
            .orderBy(desc(appointments.createdAt));

        return NextResponse.json({ success: true, data: appointmentsData });
    } catch (error) {
        console.error("Error fetching appointments:", error);
        return NextResponse.json({ success: false, message: "Failed to fetch data" }, { status: 500 });
    }
}

// 🟢 POST: HeroForm.tsx से नया अपॉइंटमेंट बुक करने के लिए (Public API)
export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { mobile, mode, appointmentDate, appointmentTime, locationDetails, amount } = body;

        if (!mobile || !mode || !appointmentDate || !appointmentTime) {
            return NextResponse.json({ success: false, message: "Missing required fields" }, { status: 400 });
        }

        // 1. पहले अपॉइंटमेंट सेव करें
        const newAppointment = await db.insert(appointments).values({
            mobile,
            mode, // 'clinic', 'home', 'online'
            appointmentDate,
            appointmentTime,
            locationDetails,
            status: "pending",
        }).returning({ id: appointments.id });

        // 2. फिर उसका पेमेंट रिकॉर्ड (Pending) सेव करें
        await db.insert(payments).values({
            appointmentId: newAppointment[0].id,
            amount: amount || 500.00, // डिफ़ॉल्ट फीस 500
            paymentStatus: "pending",
        });

        return NextResponse.json({ success: true, message: "Appointment booked successfully!" });
    } catch (error) {
        console.error("Error booking appointment:", error);
        return NextResponse.json({ success: false, message: "Booking failed" }, { status: 500 });
    }
}

// 🟢 PATCH: एडमिन पैनल से अपॉइंटमेंट या पेमेंट एडिट/ऑडिट करने के लिए
export async function PATCH(req: Request) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "super_admin") return NextResponse.json({ success: false }, { status: 401 });

    try {
        const body = await req.json();
        const { appointmentId, status, paymentStatus } = body;

        // अपॉइंटमेंट का स्टेटस अपडेट करें (e.g., Pending -> Confirmed)
        if (status) {
            await db.update(appointments).set({ status }).where(eq(appointments.id, appointmentId));
        }

        // पेमेंट का स्टेटस अपडेट करें (e.g., Pending -> Successful)
        if (paymentStatus) {
            await db.update(payments).set({ paymentStatus }).where(eq(payments.appointmentId, appointmentId));
        }

        return NextResponse.json({ success: true, message: "Record updated successfully!" });
    } catch (error) {
        console.error("Error updating record:", error);
        return NextResponse.json({ success: false, message: "Update failed" }, { status: 500 });
    }
}