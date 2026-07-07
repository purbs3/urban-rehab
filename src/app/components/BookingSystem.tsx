"use client";

import { useState, useMemo, useCallback, useEffect } from "react";

// Types
type ConsultationType = "home" | "clinic" | "video";
type Slot = { time: string; available: boolean };

interface BookingState {
    type: ConsultationType;
    patientName: string;
    age: string;
    gender: string;
    complaint: string;
    painScale: number;
    locationDetails: string;
    selectedDate: string;
    selectedTime: string;
}

export default function BookingSystem() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [availableSlots, setAvailableSlots] = useState<{ morning: Slot[], afternoon: Slot[], evening: Slot[] }>({ morning: [], afternoon: [], evening: [] });

    const [bookingData, setBookingData] = useState<BookingState>({
        type: "clinic",
        patientName: "",
        age: "",
        gender: "",
        complaint: "",
        painScale: 5,
        locationDetails: "",
        selectedDate: new Date().toISOString().split("T")[0],
        selectedTime: "",
    });

    // Generate next 7 days for calendar
    const next7Days = useMemo(() => {
        const days = [];
        for (let i = 0; i < 7; i++) {
            const d = new Date();
            d.setDate(d.getDate() + i);
            days.push({
                fullDate: d.toISOString().split("T")[0],
                dayName: d.toLocaleDateString("en-US", { weekday: 'short' }),
                dateNum: d.getDate()
            });
        }
        return days;
    }, []);

    // Fetch slots whenever Date or Type changes
    useEffect(() => {
        if (step === 3) {
            setLoading(true);
            fetch(`/api/booking/available-slots?date=${bookingData.selectedDate}&type=${bookingData.type}`)
                .then(res => res.json())
                .then(data => {
                    if (data.success) setAvailableSlots(data.slots);
                    setLoading(false);
                })
                .catch(() => setLoading(false));
        }
    }, [bookingData.selectedDate, bookingData.type, step]);

    const updateData = useCallback((key: keyof BookingState, value: any) => {
        setBookingData(prev => ({ ...prev, [key]: value }));
    }, []);

    const handleNext = useCallback(() => setStep(prev => Math.min(prev + 1, 4)), []);
    const handlePrev = useCallback(() => setStep(prev => Math.max(prev - 1, 1)), []);

    const handleCheckout = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/booking/create-intent", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(bookingData)
            });
            const data = await res.json();
            if (data.success) {
                // Here you will integrate Razorpay using data.trackingId
                alert(`Intent Created! Redirecting to Gateway. Tracking ID: ${data.trackingId}`);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl border border-navy-100 overflow-hidden">
            {/* Header & Progress */}
            <div className="bg-navy-950 p-6 sm:p-8 text-white">
                <h2 className="text-2xl font-extrabold font-serif mb-4">Book Consultation</h2>
                <div className="flex items-center gap-2">
                    {[1, 2, 3, 4].map(num => (
                        <div key={num} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${step >= num ? "bg-gold-400" : "bg-navy-800"}`} />
                    ))}
                </div>
            </div>

            <div className="p-6 sm:p-8">
                {/* Step 1: Triage & Details */}
                {step === 1 && (
                    <div className="space-y-6 fade-in">
                        <h3 className="text-lg font-bold text-navy-900 border-b border-navy-50 pb-2">Patient Details</h3>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[11px] font-bold text-navy-400 uppercase tracking-wider mb-1">Full Name</label>
                                <input type="text" value={bookingData.patientName} onChange={e => updateData("patientName", e.target.value)} className="w-full px-4 py-3 bg-navy-50 border border-navy-100 rounded-xl text-sm focus:border-gold-400 focus:outline-none" placeholder="John Doe" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[11px] font-bold text-navy-400 uppercase tracking-wider mb-1">Age</label>
                                    <input type="number" value={bookingData.age} onChange={e => updateData("age", e.target.value)} className="w-full px-4 py-3 bg-navy-50 border border-navy-100 rounded-xl text-sm focus:border-gold-400 focus:outline-none" placeholder="Years" />
                                </div>
                                <div>
                                    <label className="block text-[11px] font-bold text-navy-400 uppercase tracking-wider mb-1">Gender</label>
                                    <select value={bookingData.gender} onChange={e => updateData("gender", e.target.value)} className="w-full px-4 py-3 bg-navy-50 border border-navy-100 rounded-xl text-sm focus:border-gold-400 focus:outline-none">
                                        <option value="">Select</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-[11px] font-bold text-navy-400 uppercase tracking-wider mb-1">Primary Complaint</label>
                            <textarea value={bookingData.complaint} onChange={e => updateData("complaint", e.target.value)} rows={3} className="w-full px-4 py-3 bg-navy-50 border border-navy-100 rounded-xl text-sm focus:border-gold-400 focus:outline-none" placeholder="E.g., Lower back pain since 2 weeks..." />
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <label className="block text-[11px] font-bold text-navy-400 uppercase tracking-wider">Pain Scale: {bookingData.painScale}/10</label>
                            </div>
                            <input type="range" min="1" max="10" value={bookingData.painScale} onChange={e => updateData("painScale", parseInt(e.target.value))} className="w-full h-2 bg-navy-100 rounded-lg appearance-none cursor-pointer accent-navy-900" />
                        </div>
                    </div>
                )}

                {/* Step 2: Mode & Location */}
                {step === 2 && (
                    <div className="space-y-6 fade-in">
                        <h3 className="text-lg font-bold text-navy-900 border-b border-navy-50 pb-2">Consultation Mode</h3>

                        <div className="grid sm:grid-cols-3 gap-4">
                            {(["clinic", "home", "video"] as ConsultationType[]).map(type => (
                                <button
                                    key={type}
                                    onClick={() => updateData("type", type)}
                                    className={`p-4 rounded-xl border-2 text-left transition-all ${bookingData.type === type ? "border-gold-400 bg-gold-50/30" : "border-navy-100 bg-white hover:border-navy-200"}`}
                                >
                                    <h4 className="font-bold text-navy-900 capitalize mb-1">{type} Visit</h4>
                                    <p className="text-[10px] text-navy-500">
                                        {type === "clinic" && "Visit our premier facility"}
                                        {type === "home" && "Therapy at your doorstep"}
                                        {type === "video" && "Consult via secure video"}
                                    </p>
                                </button>
                            ))}
                        </div>

                        <div className="bg-navy-50 rounded-xl p-5 border border-navy-100">
                            {bookingData.type === "clinic" && (
                                <div>
                                    <h4 className="text-sm font-bold text-navy-900 mb-2">NPRC Global HQ (Patna)</h4>
                                    <p className="text-xs text-navy-600 mb-2">Boring Road, Near A.N. College, Patna, Bihar - 800001</p>
                                    <a href="#" className="text-gold-600 text-xs font-bold inline-flex items-center gap-1 hover:underline">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                        View on Google Maps
                                    </a>
                                </div>
                            )}
                            {bookingData.type === "home" && (
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-[11px] font-bold text-navy-400 uppercase tracking-wider mb-1">Complete Address</label>
                                        <textarea value={bookingData.locationDetails} onChange={e => updateData("locationDetails", e.target.value)} rows={3} className="w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-sm focus:border-gold-400 focus:outline-none" placeholder="House No, Street, Landmark..." />
                                    </div>
                                </div>
                            )}
                            {bookingData.type === "video" && (
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-navy-900 mb-1">Technical Requirements</h4>
                                        <p className="text-xs text-navy-600 leading-relaxed">A secure Google Meet link will be generated. Please ensure a stable internet connection and grant camera/microphone permissions before the session begins.</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Step 3: Calendar & Slots */}
                {step === 3 && (
                    <div className="space-y-6 fade-in">
                        <h3 className="text-lg font-bold text-navy-900 border-b border-navy-50 pb-2">Select Schedule</h3>

                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                            {next7Days.map((day) => (
                                <button
                                    key={day.fullDate}
                                    onClick={() => { updateData("selectedDate", day.fullDate); updateData("selectedTime", ""); }}
                                    className={`shrink-0 w-16 h-20 rounded-xl border flex flex-col items-center justify-center transition-all ${bookingData.selectedDate === day.fullDate ? "bg-navy-900 border-navy-900 text-white shadow-lg" : "bg-white border-navy-100 text-navy-500 hover:border-gold-400"}`}
                                >
                                    <span className="text-[10px] font-bold uppercase tracking-wider mb-1">{day.dayName}</span>
                                    <span className="text-xl font-extrabold">{day.dateNum}</span>
                                </button>
                            ))}
                        </div>

                        {loading ? (
                            <div className="py-12 text-center text-sm text-navy-400 flex flex-col items-center">
                                <svg className="animate-spin h-6 w-6 text-gold-400 mb-3" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                Syncing provider schedules...
                            </div>
                        ) : (
                            <div className="space-y-5">
                                {(Object.keys(availableSlots) as Array<keyof typeof availableSlots>).map(period => (
                                    <div key={period}>
                                        <h4 className="text-[10px] font-extrabold text-navy-400 uppercase tracking-widest mb-3 capitalize">{period}</h4>
                                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                                            {availableSlots[period].map(slot => (
                                                <button
                                                    key={slot.time}
                                                    disabled={!slot.available}
                                                    onClick={() => updateData("selectedTime", slot.time)}
                                                    className={`py-2.5 rounded-lg text-xs font-bold border transition-all ${bookingData.selectedTime === slot.time
                                                            ? "bg-gold-400 border-gold-400 text-navy-900 shadow-md"
                                                            : slot.available
                                                                ? "bg-white border-navy-200 text-navy-700 hover:border-gold-400 hover:text-gold-600"
                                                                : "bg-navy-50 border-navy-100 text-navy-300 cursor-not-allowed"
                                                        }`}
                                                >
                                                    {slot.time}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Step 4: Summary & Checkout */}
                {step === 4 && (
                    <div className="space-y-6 fade-in">
                        <div className="bg-navy-50 border border-navy-200 rounded-2xl p-6">
                            <div className="flex items-center justify-between border-b border-navy-200 pb-4 mb-4">
                                <h3 className="text-navy-900 font-serif font-extrabold text-xl">Invoice Summary</h3>
                                <span className="px-3 py-1 bg-white border border-navy-200 text-navy-600 text-[10px] font-extrabold rounded-md uppercase tracking-widest">Draft</span>
                            </div>

                            <div className="space-y-3 text-sm text-navy-700 mb-6">
                                <div className="flex justify-between">
                                    <span className="text-navy-500">Patient Name</span>
                                    <span className="font-bold text-navy-900">{bookingData.patientName} ({bookingData.age} {bookingData.gender.charAt(0).toUpperCase()})</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-navy-500">Consultation Mode</span>
                                    <span className="font-bold text-navy-900 capitalize">{bookingData.type} Visit</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-navy-500">Schedule</span>
                                    <span className="font-bold text-navy-900">{bookingData.selectedDate} at {bookingData.selectedTime}</span>
                                </div>
                            </div>

                            <div className="border-t border-navy-200 pt-4 flex justify-between items-end">
                                <div>
                                    <p className="text-[10px] font-extrabold text-navy-400 uppercase tracking-widest mb-1">Total Consultation Fee</p>
                                    <p className="text-xs text-emerald-600 font-bold flex items-center gap-1">
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> Taxes Included
                                    </p>
                                </div>
                                <span className="text-3xl font-black font-serif text-navy-900">
                                    ₹{bookingData.type === "home" ? "1,200" : bookingData.type === "clinic" ? "800" : "600"}
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={handleCheckout}
                            disabled={loading}
                            className="w-full py-4 bg-navy-900 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg hover:bg-navy-800 transition-all flex items-center justify-center gap-2"
                        >
                            {loading ? "Processing..." : "Pay Securely with Razorpay"}
                            {!loading && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>}
                        </button>
                        <div className="flex justify-center items-center gap-4 text-[10px] font-bold text-navy-300 uppercase tracking-widest">
                            <span>Credit Card</span> • <span>UPI</span> • <span>Net Banking</span>
                        </div>
                    </div>
                )}

                {/* Navigation Controls */}
                <div className="mt-8 pt-6 border-t border-navy-100 flex items-center justify-between">
                    {step > 1 ? (
                        <button onClick={handlePrev} className="px-6 py-2.5 rounded-xl font-bold text-xs text-navy-500 hover:bg-navy-50 transition-colors">
                            Back
                        </button>
                    ) : <div></div>}

                    {step < 4 && (
                        <button
                            onClick={handleNext}
                            disabled={
                                (step === 1 && (!bookingData.patientName || !bookingData.age)) ||
                                (step === 2 && bookingData.type === "home" && !bookingData.locationDetails) ||
                                (step === 3 && !bookingData.selectedTime)
                            }
                            className="px-8 py-3 rounded-xl font-extrabold text-xs bg-gold-400 text-navy-900 uppercase tracking-wider shadow-md hover:bg-gold-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            Continue
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}