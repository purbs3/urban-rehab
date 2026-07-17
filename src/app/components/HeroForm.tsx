"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { IconHome, IconClinic, IconVideo } from "./icons";

export default function HeroForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // फॉर्म का सारा डेटा यहाँ स्टोर होगा
  const [formData, setFormData] = useState({
    name: "", mobile: "", age: "", gender: "",
    mode: "", appointmentDate: "", appointmentTime: "", locationDetails: ""
  });

  const updateData = useCallback((key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleNext = async () => {
    setError("");

    // Step 1 Validation
    if (step === 1) {
      if (!formData.name || !formData.mobile) return setError("Please fill all details to proceed.");
      if (formData.mobile.length < 10) return setError("Please enter a valid 10-digit mobile number.");
      setStep(2);
      return;
    }

    // Step 2 Validation
    if (step === 2) {
      if (!formData.mode) return setError("Please select how you'd like to consult.");
      setStep(3);
      return;
    }

    // Step 3 Validation & API Call (Final Submit)
    if (step === 3) {
      if (!formData.appointmentDate || !formData.appointmentTime) return setError("Please select date and time.");
      if (formData.mode === "home_visit" && !formData.locationDetails) return setError("Please provide your complete address for home visit.");

      setIsSubmitting(true);

      try {
        // कंसल्टेशन मोड के हिसाब से डेटाबेस वाली वैल्यू सेट करें
        const finalMode = formData.mode === "video" ? "online" : formData.mode === "home_visit" ? "home" : "clinic";

        // मोड के हिसाब से फीस तय करें (आप इसे अपने हिसाब से बदल सकते हैं)
        const feeAmount = finalMode === "home" ? 800 : finalMode === "online" ? 300 : 500;

        const response = await fetch("/api/admin/appointments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mobile: formData.mobile,
            mode: finalMode,
            appointmentDate: formData.appointmentDate,
            appointmentTime: formData.appointmentTime,
            locationDetails: formData.mode === "home_visit" ? formData.locationDetails : "NPRC Clinic Visit",
            amount: feeAmount
          })
        });

        const data = await response.json();

        if (data.success) {
          setSuccess(true);
          // 2 सेकंड बाद सक्सेस पेज या होमपेज पर भेज दें
          setTimeout(() => {
            // अगर आपका कोई पेमेंट/सक्सेस पेज है तो यहाँ उसका URL डालें
            router.push("/success");
          }, 2000);
        } else {
          setError(data.message || "Failed to book appointment. Try again.");
        }
      } catch (err) {
        setError("Server Error. Please try again later.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  // अगर बुकिंग सफल हो गई है, तो यह सक्सेस मैसेज दिखाएँ
  if (success) {
    return (
      <div className="glass rounded-3xl p-8 border border-gold-400/30 flex flex-col items-center justify-center text-center fade-in">
        <div className="w-16 h-16 bg-gold-400/20 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-gold-400" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
        </div>
        <h3 className="text-2xl font-black text-white font-serif mb-2">Booking Confirmed!</h3>
        <p className="text-navy-300 text-sm">Your appointment details have been sent to our team. We will contact you shortly.</p>
      </div>
    );
  }

  return (
    <div className="glass rounded-3xl p-6 sm:p-8 border border-gold-400/15 relative overflow-hidden transition-all duration-300">

      {/* Persuasive Header */}
      <div className="text-center mb-6">
        <h3 className="text-2xl font-black text-white font-serif leading-tight">
          {step === 1 ? "Start Your Recovery Today" : step === 2 ? "Choose Your Mode" : "Schedule Your Session"}
        </h3>
        {step === 1 && <p className="text-navy-400 text-xs mt-2 font-medium">Takes less than 30 seconds</p>}
        {step === 3 && <p className="text-navy-400 text-xs mt-2 font-medium">Select a convenient date and time</p>}
      </div>

      {/* STEP 1: Basic Details */}
      {step === 1 && (
        <div className="space-y-4 fade-in">
          <input type="text" placeholder="Full Name" value={formData.name} onChange={(e) => updateData("name", e.target.value)} className="w-full px-4 py-3 bg-white/[0.06] border border-navy-500 rounded-xl text-white text-sm focus:outline-none focus:border-gold-400 transition-colors" />
          <input type="tel" placeholder="Mobile Number" value={formData.mobile} onChange={(e) => updateData("mobile", e.target.value.replace(/\D/g, "").slice(0, 10))} className="w-full px-4 py-3 bg-white/[0.06] border border-navy-500 rounded-xl text-white text-sm focus:outline-none focus:border-gold-400 transition-colors" />
          <div className="grid grid-cols-2 gap-3">
            <input type="number" placeholder="Age" value={formData.age} onChange={(e) => updateData("age", e.target.value)} className="w-full px-4 py-3 bg-white/[0.06] border border-navy-500 rounded-xl text-white text-sm focus:outline-none focus:border-gold-400 transition-colors" />
            <select value={formData.gender} onChange={(e) => updateData("gender", e.target.value)} className="w-full px-4 py-3 bg-white/[0.06] border border-navy-500 rounded-xl text-white text-sm focus:outline-none focus:border-gold-400 transition-colors [&>option]:bg-navy-900">
              <option value="">Gender</option><option value="male">Male</option><option value="female">Female</option>
            </select>
          </div>
        </div>
      )}

      {/* STEP 2: Consultation Mode */}
      {step === 2 && (
        <div className="grid grid-cols-3 gap-2 fade-in">
          {[
            { value: "home_visit", icon: <IconHome size={20} />, label: "Home Visit" },
            { value: "clinic", icon: <IconClinic size={20} />, label: "Clinic" },
            { value: "video", icon: <IconVideo size={20} />, label: "Tele-Rehab" },
          ].map((opt) => (
            <button key={opt.value} type="button" onClick={() => updateData("mode", opt.value)} className={`flex flex-col items-center justify-center gap-2 py-5 rounded-xl border transition-all ${formData.mode === opt.value ? "border-gold-400 bg-gold-400/10 text-gold-300 scale-[1.02] shadow-inner shadow-gold-500/20" : "border-navy-600 bg-white/[0.03] text-navy-400 hover:bg-white/[0.06]"}`}>
              {opt.icon} <span className="text-[10px] font-bold uppercase tracking-wider">{opt.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* STEP 3: Date & Time Setup */}
      {step === 3 && (
        <div className="space-y-4 fade-in">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold text-navy-400 uppercase tracking-widest pl-1 mb-1 block">Select Date</label>
              <input type="date" min={new Date().toISOString().split("T")[0]} value={formData.appointmentDate} onChange={(e) => updateData("appointmentDate", e.target.value)} className="w-full px-4 py-3 bg-white/[0.06] border border-navy-500 rounded-xl text-white text-sm focus:outline-none focus:border-gold-400 transition-colors [color-scheme:dark]" />
            </div>
            <div>
              <label className="text-[10px] font-bold text-navy-400 uppercase tracking-widest pl-1 mb-1 block">Preferred Time</label>
              <select value={formData.appointmentTime} onChange={(e) => updateData("appointmentTime", e.target.value)} className="w-full px-4 py-3 bg-white/[0.06] border border-navy-500 rounded-xl text-white text-sm focus:outline-none focus:border-gold-400 transition-colors [&>option]:bg-navy-900">
                <option value="">Time Slot</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:30 AM">11:30 AM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="04:30 PM">04:30 PM</option>
                <option value="06:00 PM">06:00 PM</option>
              </select>
            </div>
          </div>

          {/* अगर होम विज़िट चुना है तो Address वाला बॉक्स दिखेगा */}
          {formData.mode === "home_visit" && (
            <div className="fade-in pt-2">
              <label className="text-[10px] font-bold text-gold-400 uppercase tracking-widest pl-1 mb-1 block">Complete Address for Home Visit</label>
              <textarea
                rows={2} placeholder="House no, Street, Landmark, Pincode"
                value={formData.locationDetails}
                onChange={(e) => updateData("locationDetails", e.target.value)}
                className="w-full px-4 py-3 bg-white/[0.06] border border-gold-500/50 rounded-xl text-white text-sm focus:outline-none focus:border-gold-400 transition-colors resize-none"
              />
            </div>
          )}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mt-4 p-3 bg-red-900/30 border border-red-500/30 rounded-lg flex items-center gap-2">
          <svg className="w-4 h-4 text-red-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <p className="text-red-400 text-xs font-bold">{error}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6">
        {step > 1 && (
          <button onClick={() => setStep(step - 1)} disabled={isSubmitting} className="px-5 py-3.5 bg-white/[0.05] border border-navy-500 text-white font-extrabold rounded-xl uppercase tracking-widest text-sm hover:bg-white/[0.1] transition-colors disabled:opacity-50">
            Back
          </button>
        )}
        <button onClick={handleNext} disabled={isSubmitting} className="flex-1 py-3.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold rounded-xl uppercase tracking-widest text-sm shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 hover:-translate-y-0.5 transition-all disabled:opacity-70 flex justify-center items-center gap-2">
          {isSubmitting ? (
            <>
              <svg className="animate-spin w-4 h-4 text-navy-900" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              Processing...
            </>
          ) : step === 1 ? "Next Step" : step === 2 ? "Select Date & Time" : "Confirm & Book"}
        </button>
      </div>
    </div>
  );
}