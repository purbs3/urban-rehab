"use client";
import { useState } from "react";

export default function SmartTriageModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [step, setStep] = useState(1);
    const [selections, setSelections] = useState({ region: "", duration: "", intensity: "" });

    if (!isOpen) return null;

    const handleNext = (key: string, value: string) => {
        setSelections({ ...selections, [key]: value });
        if (step < 3) setStep(step + 1);
        else setStep(4); // Result Step
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 modal-in overflow-hidden">
                <button onClick={onClose} className="absolute top-4 right-4 text-navy-400 hover:text-navy-900">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>

                <div className="mb-6 text-center">
                    <h3 className="text-navy-900 font-extrabold text-xl font-serif">Smart Triage</h3>
                    <div className="flex justify-center gap-2 mt-3">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className={`h-1.5 rounded-full transition-all ${i <= step ? "w-8 bg-gold-400" : "w-2 bg-navy-100"}`} />
                        ))}
                    </div>
                </div>

                {step === 1 && (
                    <div className="space-y-3">
                        <p className="text-navy-700 text-sm font-bold mb-4 text-center">Where is your primary discomfort?</p>
                        {["Knee & Lower Limb", "Back & Spine", "Neck & Shoulder", "Neurological (Stroke/Nerve)"].map((opt) => (
                            <button key={opt} onClick={() => handleNext("region", opt)} className="w-full py-3.5 border-2 border-navy-100 rounded-xl text-navy-700 text-sm font-semibold hover:border-gold-400 hover:bg-gold-50/30 transition-all">
                                {opt}
                            </button>
                        ))}
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-3">
                        <p className="text-navy-700 text-sm font-bold mb-4 text-center">How long have you had this issue?</p>
                        {["Less than 1 week (Acute)", "1 to 4 weeks", "More than a month (Chronic)", "Post-Surgery"].map((opt) => (
                            <button key={opt} onClick={() => handleNext("duration", opt)} className="w-full py-3.5 border-2 border-navy-100 rounded-xl text-navy-700 text-sm font-semibold hover:border-gold-400 hover:bg-gold-50/30 transition-all">
                                {opt}
                            </button>
                        ))}
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-3">
                        <p className="text-navy-700 text-sm font-bold mb-4 text-center">Rate your pain intensity (1-10)</p>
                        {["1 - 3 (Mild)", "4 - 7 (Moderate)", "8 - 10 (Severe)"].map((opt) => (
                            <button key={opt} onClick={() => handleNext("intensity", opt)} className="w-full py-3.5 border-2 border-navy-100 rounded-xl text-navy-700 text-sm font-semibold hover:border-gold-400 hover:bg-gold-50/30 transition-all">
                                {opt}
                            </button>
                        ))}
                    </div>
                )}

                {step === 4 && (
                    <div className="text-center fade-in-up">
                        <div className="w-16 h-16 mx-auto bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-4">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <h4 className="text-navy-900 font-extrabold text-lg mb-2">Analysis Complete</h4>
                        <p className="text-navy-500 text-xs leading-relaxed mb-6">Based on your {selections.duration} {selections.region} issue with {selections.intensity.split(' ')[0]} pain, we recommend:</p>

                        <div className="bg-navy-900 rounded-2xl p-5 mb-6 text-left border border-gold-400/30">
                            <span className="text-gold-400 text-[10px] font-extrabold uppercase tracking-widest">Recommended Plan</span>
                            <h5 className="text-white font-serif text-lg font-bold mt-1">Urban Care+ Pro</h5>
                            <ul className="mt-3 space-y-2 text-navy-200 text-xs">
                                <li className="flex gap-2 items-center"><svg className="w-3 h-3 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> 5 Home Visits</li>
                                <li className="flex gap-2 items-center"><svg className="w-3 h-3 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> Full HEP Access</li>
                            </ul>
                        </div>
                        <button className="w-full py-4 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg">
                            Proceed to Checkout
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}