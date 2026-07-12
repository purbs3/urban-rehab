"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";

export default function AppointmentPage() {
    const router = useRouter();
    const [formData, setFormData] = useState<any>(null);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
    const [selectedTime, setSelectedTime] = useState("");
    const [slots, setSlots] = useState<any>({ morning: [], afternoon: [], evening: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const data = sessionStorage.getItem("pendingBooking");
        if (!data) router.push("/");
        else setFormData(JSON.parse(data));
    }, [router]);

    useEffect(() => {
        if (formData) {
            setLoading(true);
            fetch(`/api/booking/available-slots?date=${selectedDate}&type=${formData.mode}`)
                .then(res => res.json())
                .then(d => { if (d.success) setSlots(d.slots); setLoading(false); });
        }
    }, [selectedDate, formData]);

    const next7Days = useMemo(() => {
        return Array.from({ length: 7 }).map((_, i) => {
            const d = new Date(); d.setDate(d.getDate() + i);
            return { fullDate: d.toISOString().split("T")[0], dayName: d.toLocaleDateString("en-US", { weekday: 'short' }), dateNum: d.getDate() };
        });
    }, []);

    const handleFinish = () => {
        if (!selectedTime) return alert("Please select a time slot");
        sessionStorage.setItem("pendingBooking", JSON.stringify({ ...formData, selectedDate, selectedTime }));
        router.push("/checkout");
    };

    if (!formData) return null;

    return (
        <div className="min-h-screen bg-navy-950 p-4 sm:p-10 flex flex-col items-center">
            {/* Main Full-Page Container */}
            <div className="w-full max-w-4xl bg-navy-900/40 p-6 sm:p-10 rounded-[2rem] border border-navy-700/50 shadow-2xl backdrop-blur-sm">

                <h2 className="text-white text-3xl font-extrabold font-serif mb-8 text-center">Select Your Appointment</h2>

                {/* Grid Layout: Dates on Left (Desktop), Slots on Right (Desktop) */}
                <div className="grid md:grid-cols-12 gap-8">

                    {/* Dates Column */}
                    <div className="md:col-span-4 space-y-4">
                        <h4 className="text-navy-400 text-xs font-bold uppercase tracking-widest mb-4">Select Date</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-1 gap-2">
                            {next7Days.map((d) => (
                                <button
                                    key={d.fullDate}
                                    onClick={() => setSelectedDate(d.fullDate)}
                                    className={`flex items-center gap-4 p-3 rounded-2xl border transition-all ${selectedDate === d.fullDate ? "bg-gold-400 text-navy-900 border-gold-400" : "bg-navy-800/50 border-navy-700 text-navy-300 hover:bg-navy-800"}`}
                                >
                                    <span className="text-2xl font-black">{d.dateNum}</span>
                                    <span className="text-sm font-bold uppercase">{d.dayName}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Slots Column */}
                    <div className="md:col-span-8">
                        <h4 className="text-navy-400 text-xs font-bold uppercase tracking-widest mb-4">Available Slots</h4>
                        {loading ? (
                            <div className="text-center py-20 text-gold-400">Syncing available slots...</div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                {Object.entries(slots).map(([period, timeSlots]: any) => (
                                    timeSlots.length > 0 && (
                                        <div key={period} className="bg-navy-950/30 p-4 rounded-2xl border border-navy-800">
                                            <h4 className="text-[10px] text-navy-500 uppercase font-bold mb-3">{period}</h4>
                                            <div className="grid grid-cols-2 gap-2">
                                                {timeSlots.map((s: any) => (
                                                    <button
                                                        key={s.time}
                                                        onClick={() => setSelectedTime(s.time)}
                                                        className={`py-2.5 rounded-lg text-xs font-bold transition-all ${selectedTime === s.time ? "bg-gold-400 text-navy-900" : "bg-navy-800 text-navy-200 hover:bg-navy-700"}`}
                                                    >
                                                        {s.time}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer Action Button */}
                <div className="mt-10 border-t border-navy-700 pt-6 flex justify-end">
                    <button
                        onClick={handleFinish}
                        className="w-full md:w-auto px-12 py-4 bg-emerald-500 text-navy-900 font-extrabold rounded-2xl hover:bg-emerald-400 transition-all text-sm uppercase tracking-widest"
                    >
                        Proceed to Payment
                    </button>
                </div>
            </div>
        </div>
    );
}