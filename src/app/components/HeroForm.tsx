"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation"; // 🟢 रीडायरेक्ट के लिए इम्पोर्ट किया
import { IconHome, IconClinic, IconVideo } from "./icons";

// Types
type ConsultationType = "home_visit" | "clinic" | "video";
type Slot = { time: string; available: boolean };

interface BookingState {
  name: string;
  mobile: string;
  age: string;
  gender: string;
  complaint: string;
  painScale: number;
  mode: ConsultationType | "";
  locationDetails: string;
  selectedDate: string;
  selectedTime: string;
}

export default function HeroForm() {
  const router = useRouter(); // 🟢 राऊटर इनिशियलाइज़ किया
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // Success स्टेट यहाँ से हटा दी गई है क्योंकि अब पेमेंट /checkout पेज पर होगी

  const [availableSlots, setAvailableSlots] = useState<{ morning: Slot[], afternoon: Slot[], evening: Slot[] }>({ morning: [], afternoon: [], evening: [] });

  const [formData, setFormData] = useState<BookingState>({
    name: "",
    mobile: "",
    age: "",
    gender: "",
    complaint: "",
    painScale: 5,
    mode: "",
    locationDetails: "",
    selectedDate: new Date().toISOString().split("T")[0],
    selectedTime: "",
  });

  // Generate next 7 days for the calendar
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

  // Fetch slots whenever Date or Mode changes in Step 3
  useEffect(() => {
    if (step === 3 && formData.mode) {
      setLoading(true);
      fetch(`/api/booking/available-slots?date=${formData.selectedDate}&type=${formData.mode}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) setAvailableSlots(data.slots);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [formData.selectedDate, formData.mode, step]);

  const updateData = useCallback((key: keyof BookingState, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleNext = () => {
    setError("");
    if (step === 1 && (!formData.name || !formData.mobile || formData.mobile.length < 10)) {
      setError("Please enter a valid name and 10-digit mobile number.");
      return;
    }
    if (step === 2 && !formData.mode) {
      setError("Please select a consultation mode.");
      return;
    }
    if (step === 2 && formData.mode === "home_visit" && !formData.locationDetails) {
      setError("Please enter your complete address for the home visit.");
      return;
    }
    if (step === 3 && !formData.selectedTime) {
      setError("Please select an available time slot.");
      return;
    }

    // 🟢 Step 3 पूरा होने पर डेटा सेव करें और Checkout पर भेजें 🟢
    if (step === 3) {
      sessionStorage.setItem("pendingBooking", JSON.stringify(formData));
      router.push("/checkout");
      return;
    }

    setStep(prev => Math.min(prev + 1, 3)); // अब मैक्सिमम स्टेप 3 ही रहेगा
  };

  const handlePrev = () => {
    setError("");
    setStep(prev => Math.max(prev - 1, 1));
  };

  return (
    <div id="hero-form" className="glass rounded-3xl p-6 sm:p-8 border border-gold-400/15 relative overflow-hidden">
      {/* Decorative corner */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-gold-400/[0.04] rounded-full blur-2xl pointer-events-none" />

      {/* ─── Header ─── */}
      <div className="text-center mb-6 relative">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500/15 border border-emerald-400/30 rounded-full mb-3">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-emerald-300 text-[11px] font-bold tracking-[0.12em] uppercase">
            Experts Available
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-white font-serif leading-tight mb-2">
          {step === 1 && "Patient Details"}
          {step === 2 && "Consultation Mode"}
          {step === 3 && "Select Schedule"}
        </h3>

        {/* Progress Bar (अब 3 स्टेप्स का है) */}
        <div className="flex items-center justify-center gap-1.5 mt-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i <= step ? "w-8 bg-gold-400 shadow-[0_0_8px_rgba(201,162,39,0.5)]" : "w-4 bg-navy-600/50"}`} />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {/* ─── STEP 1: Details & Triage ─── */}
        {step === 1 && (
          <div className="space-y-3.5 fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Name */}
              <div className="relative group sm:col-span-2">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400 group-focus-within:text-gold-400 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => updateData("name", e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-white/[0.06] border border-navy-500/40 rounded-xl text-white placeholder:text-navy-400 focus:outline-none focus:border-gold-400/70 focus:bg-white/[0.08] focus:ring-1 focus:ring-gold-400/30 transition-all text-sm"
                />
              </div>

              {/* Mobile */}
              <div className="relative group sm:col-span-2">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400 text-xs font-bold tracking-wide group-focus-within:text-gold-400 transition-colors">
                  +91
                </span>
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  value={formData.mobile}
                  onChange={(e) => updateData("mobile", e.target.value.replace(/\D/g, "").slice(0, 10))}
                  className="w-full pl-12 pr-4 py-3.5 bg-white/[0.06] border border-navy-500/40 rounded-xl text-white placeholder:text-navy-400 focus:outline-none focus:border-gold-400/70 focus:bg-white/[0.08] focus:ring-1 focus:ring-gold-400/30 transition-all text-sm"
                />
              </div>

              <input
                type="number"
                placeholder="Age"
                value={formData.age}
                onChange={(e) => updateData("age", e.target.value)}
                className="w-full px-4 py-3 bg-white/[0.06] border border-navy-500/40 rounded-xl text-white placeholder:text-navy-400 focus:outline-none focus:border-gold-400/70 focus:bg-white/[0.08] focus:ring-1 focus:ring-gold-400/30 transition-all text-sm"
              />

              <select
                value={formData.gender}
                onChange={(e) => updateData("gender", e.target.value)}
                className="w-full px-4 py-3 bg-white/[0.06] border border-navy-500/40 rounded-xl text-white placeholder:text-navy-400 focus:outline-none focus:border-gold-400/70 focus:bg-white/[0.08] focus:ring-1 focus:ring-gold-400/30 transition-all text-sm [&>option]:bg-navy-900"
              >
                <option value="">Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <textarea
              rows={2}
              placeholder="Primary Complaint (e.g. Back pain)"
              value={formData.complaint}
              onChange={(e) => updateData("complaint", e.target.value)}
              className="w-full px-4 py-3 bg-white/[0.06] border border-navy-500/40 rounded-xl text-white placeholder:text-navy-400 focus:outline-none focus:border-gold-400/70 focus:bg-white/[0.08] focus:ring-1 focus:ring-gold-400/30 transition-all text-sm"
            />

            <div className="pt-2">
              <label className="block text-[11px] font-bold text-navy-300 uppercase tracking-wider mb-2 flex justify-between">
                <span>Pain Scale</span>
                <span className="text-gold-400">{formData.painScale}/10</span>
              </label>
              <input
                type="range" min="1" max="10"
                value={formData.painScale}
                onChange={e => updateData("painScale", parseInt(e.target.value))}
                className="w-full h-1.5 bg-navy-600 rounded-lg appearance-none cursor-pointer accent-gold-400"
              />
            </div>
          </div>
        )}

        {/* ─── STEP 2: Mode & Location ─── */}
        {step === 2 && (
          <div className="space-y-4 fade-in">
            {/* Radio Cards */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: "home_visit", icon: <IconHome size={20} />, label: "Home" },
                { value: "clinic", icon: <IconClinic size={20} />, label: "Clinic" },
                { value: "video", icon: <IconVideo size={20} />, label: "Video" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => updateData("mode", opt.value)}
                  className={`flex flex-col items-center gap-1.5 py-4 rounded-xl border text-xs font-semibold transition-all ${formData.mode === opt.value
                    ? "border-gold-400/60 bg-gold-400/10 text-gold-300 shadow-sm shadow-gold-400/10"
                    : "border-navy-600/40 bg-white/[0.03] text-navy-300 hover:border-navy-500/60 hover:bg-white/[0.05]"
                    }`}
                >
                  {opt.icon}
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>

            <div className="mt-4 p-4 rounded-xl bg-white/[0.03] border border-navy-500/30">
              {formData.mode === "clinic" && (
                <div className="text-center">
                  <h4 className="text-sm font-bold text-white mb-1">NPRC Global HQ</h4>
                  <p className="text-xs text-navy-300">Boring Road, Near A.N. College, Patna</p>
                </div>
              )}
              {formData.mode === "home_visit" && (
                <textarea
                  rows={3}
                  placeholder="Complete Address (House No, Area, Landmark)"
                  value={formData.locationDetails}
                  onChange={(e) => updateData("locationDetails", e.target.value)}
                  className="w-full px-4 py-3 bg-white/[0.06] border border-navy-500/40 rounded-xl text-white placeholder:text-navy-400 focus:outline-none focus:border-gold-400/70 focus:bg-white/[0.08] focus:ring-1 focus:ring-gold-400/30 transition-all text-sm"
                />
              )}
              {formData.mode === "video" && (
                <div className="text-center">
                  <h4 className="text-sm font-bold text-white mb-1">Tele-Rehab Session</h4>
                  <p className="text-xs text-navy-300">A secure Google Meet link will be sent to your WhatsApp.</p>
                </div>
              )}
              {!formData.mode && (
                <p className="text-xs text-center text-navy-400">Select a mode to continue.</p>
              )}
            </div>
          </div>
        )}

        {/* ─── STEP 3: Calendar & Slots (Fully Responsive) ─── */}
        {step === 3 && (
          <div className="space-y-6 fade-in w-full max-w-lg mx-auto">

            {/* Dates Horizontal Scroll - Mobile-optimized edge-to-edge */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
              {next7Days.map((day) => (
                <button
                  key={day.fullDate}
                  onClick={() => { updateData("selectedDate", day.fullDate); updateData("selectedTime", ""); }}
                  className={`shrink-0 w-16 h-20 sm:w-20 sm:h-24 rounded-2xl border flex flex-col items-center justify-center transition-all duration-300 ${formData.selectedDate === day.fullDate
                      ? "bg-gold-400 border-gold-400 text-navy-900 shadow-lg shadow-gold-400/20 scale-[1.02]"
                      : "bg-white/[0.03] border-navy-600/40 text-navy-300 hover:border-navy-500/60"
                    }`}
                >
                  <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider mb-1">{day.dayName}</span>
                  <span className="text-lg sm:text-xl font-extrabold">{day.dateNum}</span>
                </button>
              ))}
            </div>

            {/* Slots Section */}
            {loading ? (
              <div className="py-12 text-center text-sm text-gold-400 flex flex-col items-center">
                <svg className="animate-spin h-8 w-8 mb-3" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Syncing available slots...
              </div>
            ) : (
              <div className="space-y-6 max-h-[320px] overflow-y-auto pr-2 custom-scrollbar">
                {(Object.keys(availableSlots) as Array<keyof typeof availableSlots>).map(period => (
                  availableSlots[period].length > 0 && (
                    <div key={period} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                      <h4 className="text-[10px] font-extrabold text-navy-400 uppercase tracking-widest mb-3 capitalize">
                        {period}
                      </h4>

                      {/* Responsive Grid: Mobile mein 3, Tablet+ mein 4 columns */}
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                        {availableSlots[period].map(slot => (
                          <button
                            key={slot.time}
                            disabled={!slot.available}
                            onClick={() => updateData("selectedTime", slot.time)}
                            className={`py-3 rounded-lg text-[11px] sm:text-[12px] font-bold border transition-all duration-200 active:scale-95 ${formData.selectedTime === slot.time
                                ? "bg-gold-400 border-gold-400 text-navy-900 shadow-md ring-2 ring-gold-400/20"
                                : slot.available
                                  ? "bg-white/[0.03] border-navy-500/40 text-white hover:border-gold-400/50 hover:bg-navy-800/30"
                                  : "bg-transparent border-navy-800/50 text-navy-700 cursor-not-allowed opacity-50"
                              }`}
                          >
                            {slot.time}
                          </button>
                        ))}
                      </div>
                    </div>
                  )
                ))}
              </div>
            )}
          </div>
        )}
        {/* Error Handling */}
        {error && (
          <div className="flex items-center gap-2 bg-red-500/15 border border-red-400/30 rounded-xl px-4 py-2.5 text-red-300 text-xs mt-3">
            <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}

        {/* ─── Navigation Buttons ─── */}
        <div className="flex gap-3 pt-2">
          {step > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              className={`${step === 3 ? 'w-1/3' : 'w-1/3'} py-3.5 bg-white/[0.05] text-white font-bold text-xs rounded-xl hover:bg-white/[0.1] transition-all border border-navy-500/30`}
            >
              Back
            </button>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className={`${step === 1 ? 'w-full' : 'w-2/3'} py-3.5 bg-gold-400 text-navy-900 font-extrabold text-sm rounded-xl hover:bg-gold-300 transition-all shadow-lg shadow-gold-500/20 uppercase tracking-widest`}
            >
              Continue
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="w-2/3 py-3.5 bg-gradient-to-r from-emerald-500 to-emerald-400 text-navy-900 font-extrabold text-xs rounded-xl hover:from-emerald-400 uppercase tracking-widest flex items-center justify-center gap-2"
            >
              Proceed to Payment
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          )}
        </div>
      </div>

      {/* ─── Trust Signals ─── */}
      <div className="flex items-center justify-center gap-5 mt-6 pt-4 border-t border-navy-700/30">
        {[
          { label: "Secure Payment" },
          { label: "Expert Physios" },
          { label: "100% Private" },
        ].map((t) => (
          <div key={t.label} className="flex items-center gap-1.5 text-navy-400 text-[10px]">
            <svg className="w-3 h-3 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {t.label}
          </div>
        ))}
      </div>
    </div>
  );
}