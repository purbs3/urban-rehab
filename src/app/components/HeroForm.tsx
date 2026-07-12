"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { IconHome, IconClinic, IconVideo } from "./icons";

export default function HeroForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "", mobile: "", age: "", gender: "",
    complaint: "", painScale: 5, mode: "", locationDetails: ""
  });

  const updateData = useCallback((key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleNext = () => {
    setError("");
    if (step === 1 && (!formData.name || !formData.mobile)) return setError("Please fill all details to proceed.");
    if (step === 2 && !formData.mode) return setError("Please select how you'd like to consult.");

    if (step === 2) {
      sessionStorage.setItem("pendingBooking", JSON.stringify(formData));
      router.push("/appointment");
      return;
    }
    setStep(2);
  };

  return (
    <div className="glass rounded-3xl p-6 sm:p-8 border border-gold-400/15 relative overflow-hidden">
      {/* Persuasive Header */}
      <div className="text-center mb-6">
        <h3 className="text-2xl font-black text-white font-serif leading-tight">
          {step === 1 ? "Start Your Recovery Today" : "Choose Your Mode"}
        </h3>
        {step === 1 && <p className="text-navy-400 text-xs mt-2 font-medium">Takes less than 30 seconds</p>}
      </div>

      {step === 1 && (
        <div className="space-y-4 fade-in">
          <input type="text" placeholder="Full Name" value={formData.name} onChange={(e) => updateData("name", e.target.value)} className="w-full px-4 py-3 bg-white/[0.06] border border-navy-500 rounded-xl text-white text-sm" />
          <input type="tel" placeholder="Mobile Number" value={formData.mobile} onChange={(e) => updateData("mobile", e.target.value.replace(/\D/g, "").slice(0, 10))} className="w-full px-4 py-3 bg-white/[0.06] border border-navy-500 rounded-xl text-white text-sm" />
          <div className="grid grid-cols-2 gap-3">
            <input type="number" placeholder="Age" value={formData.age} onChange={(e) => updateData("age", e.target.value)} className="w-full px-4 py-3 bg-white/[0.06] border border-navy-500 rounded-xl text-white text-sm" />
            <select value={formData.gender} onChange={(e) => updateData("gender", e.target.value)} className="w-full px-4 py-3 bg-white/[0.06] border border-navy-500 rounded-xl text-white text-sm [&>option]:bg-navy-900">
              <option value="">Gender</option><option value="male">Male</option><option value="female">Female</option>
            </select>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="grid grid-cols-3 gap-2 fade-in">
          {[
            { value: "home_visit", icon: <IconHome size={20} />, label: "Home Visit" },
            { value: "clinic", icon: <IconClinic size={20} />, label: "Clinic" },
            { value: "video", icon: <IconVideo size={20} />, label: "Tele-Rehab" },
          ].map((opt) => (
            <button key={opt.value} type="button" onClick={() => updateData("mode", opt.value)} className={`flex flex-col items-center gap-2 py-4 rounded-xl border text-[10px] font-bold ${formData.mode === opt.value ? "border-gold-400 bg-gold-400/10 text-gold-300" : "border-navy-600 bg-white/[0.03] text-navy-400"}`}>
              {opt.icon} <span>{opt.label}</span>
            </button>
          ))}
        </div>
      )}

      {error && <p className="text-red-400 text-xs text-center mt-4 font-bold">{error}</p>}
      <button onClick={handleNext} className="w-full mt-6 py-3.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold rounded-xl uppercase tracking-widest text-sm shadow-lg shadow-gold-500/20">
        {step === 1 ? "Next Step" : "Continue"}
      </button>
    </div>
  );
}