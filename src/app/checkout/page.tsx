"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link"; // नया लिंक इम्पोर्ट
import PaymentGateway from "../components/PaymentGateway";

export default function CheckoutPage() {
    const router = useRouter();
    const [bookingData, setBookingData] = useState<any>(null);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const savedData = sessionStorage.getItem("pendingBooking");
        if (savedData) {
            setBookingData(JSON.parse(savedData));
        } else {
            router.push("/");
        }
    }, [router]);

    const handlePaymentSuccess = async () => {
        try {
            await fetch("/api/booking/create-intent", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(bookingData),
            });
            sessionStorage.removeItem("pendingBooking");
            setSuccess(true);
        } catch (error) {
            console.error("Booking failed:", error);
        }
    };

    if (!bookingData) return <div className="min-h-screen bg-navy-50 flex items-center justify-center"><p>Loading...</p></div>;

    if (success) {
        return (
            <div className="min-h-screen bg-navy-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl p-10 text-center shadow-2xl max-w-md w-full">
                    {/* Logo in Success Page */}
                    <img src="/urban-rehab-logo.png" alt="Logo" className="h-16 mx-auto mb-6" />

                    <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-emerald-100 flex items-center justify-center">
                        <svg className="w-10 h-10 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h3 className="text-3xl font-extrabold text-navy-900 font-serif mb-2">Booking Confirmed!</h3>
                    <p className="text-navy-500 text-sm mb-8">
                        Your <span className="font-bold capitalize">{bookingData.mode.replace("_", " ")}</span> is scheduled for <span className="font-bold">{bookingData.selectedDate} at {bookingData.selectedTime}</span>.
                    </p>
                    <a href="/" className="px-6 py-3 bg-navy-900 text-white rounded-xl text-sm font-bold shadow-lg">Return to Home</a>
                </div>
            </div>
        );
    }

    const amount = bookingData.mode === "home_visit" ? 1200 : bookingData.mode === "clinic" ? 800 : 600;

    return (
        <div className="min-h-screen bg-navy-50 py-12 px-4 sm:px-6">

            {/* नया: Logo और Back Button सेक्शन */}
            <div className="max-w-4xl mx-auto mb-8 flex justify-between items-center">
                <Link href="/" className="text-navy-600 font-bold hover:text-navy-900 transition flex items-center">
                    ← Home
                </Link>
                <div className="flex-1 text-center">
                    <img src="/urban-rehab-logo.png" alt="Logo" className="h-20 mx-auto" />
                </div>
                <div className="w-16"></div> {/* संतुलन के लिए खाली जगह */}
            </div>

            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-navy-900">Complete Your Booking</h1>
                    <p className="text-navy-500 mt-2">Review your details and make a secure payment.</p>
                </div>

                <div className="grid md:grid-cols-5 gap-8 items-start">
                    <div className="md:col-span-2 bg-white rounded-3xl p-6 shadow-xl border border-navy-100">
                        <h3 className="text-xl font-extrabold font-serif text-navy-900 mb-6 border-b border-navy-100 pb-4">Order Summary</h3>
                        <div className="space-y-4 text-sm">
                            <div>
                                <p className="text-[10px] text-navy-400 font-bold uppercase tracking-widest">Patient Name</p>
                                <p className="font-bold text-navy-900">{bookingData.name}</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-navy-400 font-bold uppercase tracking-widest">Consultation Mode</p>
                                <p className="font-bold text-navy-900 capitalize">{bookingData.mode.replace("_", " ")}</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-navy-400 font-bold uppercase tracking-widest">Schedule</p>
                                <p className="font-bold text-navy-900">{bookingData.selectedDate} • {bookingData.selectedTime}</p>
                            </div>
                        </div>
                        <div className="mt-8 pt-6 border-t border-navy-100 flex justify-between items-end">
                            <p className="text-[10px] text-navy-400 font-bold uppercase tracking-widest">Total Amount</p>
                            <p className="text-3xl font-black font-serif text-navy-900">₹{amount}</p>
                        </div>
                    </div>

                    <div className="md:col-span-3">
                        <PaymentGateway
                            amount={amount}
                            orderId={`UR-${Date.now().toString().slice(-6)}`}
                            patientName={bookingData.name}
                            onSuccess={handlePaymentSuccess}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}