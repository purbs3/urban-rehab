"use client";

import { useState } from "react";
import { IconBrain, IconStar, IconCreditCard, IconLock, IconShieldCheck } from "./icons";

// 🟢 FIX: Interface Define किया है ताकि TypeScript इसे ठीक से पहचाने
interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const [emiEnabled, setEmiEnabled] = useState(true);
  const [step, setStep] = useState(1);

  if (!isOpen) return null;

  const packagePrice = 24999;
  const emiAmount = Math.ceil(packagePrice / 3);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center px-4 backdrop-in" onClick={onClose}>
      <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" />

      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl shadow-navy-950/40 overflow-hidden modal-in max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>

        {/* ─── Header ─── */}
        <div className="bg-navy-900 px-6 py-5 relative">
          <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 bg-navy-800/60 rounded-lg flex items-center justify-center text-navy-300 hover:text-white hover:bg-navy-700 transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg shadow-gold-500/25 text-navy-900"><IconBrain size={24} /></div>
            <div>
              <span className="px-2 py-0.5 bg-gold-400/20 text-gold-400 text-[9px] font-extrabold rounded-md uppercase tracking-wider">Most Popular</span>
              <h3 className="text-white font-extrabold text-lg font-serif mt-1">SCI / Stroke Recovery Plan</h3>
              <p className="text-navy-300 text-xs">15 Days • Daily Home Visits • Consultant Reviews</p>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* ─── Step Indicator ─── */}
          <div className="flex items-center gap-2 mb-6">
            {["Package", "Payment", "Confirm"].map((s, i) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${i + 1 <= step ? "bg-gold-400 text-navy-900" : "bg-navy-100 text-navy-400"}`}>{i + 1}</div>
                <span className={`text-xs font-semibold hidden sm:inline ${i + 1 <= step ? "text-navy-900" : "text-navy-400"}`}>{s}</span>
                {i < 2 && <div className={`flex-1 h-0.5 rounded-full ${i + 1 < step ? "bg-gold-400" : "bg-navy-100"}`} />}
              </div>
            ))}
          </div>

          {step === 1 && (
            <>
              {/* ─── Package Summary ─── */}
              <div className="bg-navy-50/60 rounded-xl p-4 mb-5 border border-navy-100">
                <h4 className="text-navy-900 font-bold text-sm mb-3">What&apos;s Included:</h4>
                <div className="space-y-2">
                  {["Daily home-visits by certified neuro-physio", "Weekly Consultant Review & Progress Report", "Customized neuroplasticity exercise chart", "Caregiver training & education sessions", "24/7 WhatsApp clinical support"].map((f) => (
                    <div key={f} className="flex items-center gap-2 text-[13px] text-navy-700">
                      <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              {/* ─── EMI Toggle ─── */}
              <div className={`rounded-xl p-4 mb-5 border-2 transition-all ${emiEnabled ? "border-gold-400 bg-gold-50/50" : "border-navy-200 bg-white"}`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <IconCreditCard size={18} className="text-navy-700" />
                    <div>
                      <h4 className="text-navy-900 font-bold text-sm">Pay in 3 Easy EMIs</h4>
                      <p className="text-navy-500 text-[11px]">0% Interest • No extra charges</p>
                    </div>
                  </div>
                  <button onClick={() => setEmiEnabled(!emiEnabled)} className={`relative w-12 h-7 rounded-full transition-colors ${emiEnabled ? "bg-gold-400" : "bg-navy-200"}`}>
                    <span className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${emiEnabled ? "left-6" : "left-1"}`} />
                  </button>
                </div>
                {emiEnabled && (
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gold-200/50">
                    {[1, 2, 3].map((m) => (
                      <div key={m} className="text-center p-2 bg-white rounded-lg border border-gold-200/60">
                        <p className="text-[10px] text-navy-500 font-semibold">Month {m}</p>
                        <p className="text-navy-900 font-extrabold text-sm font-serif">₹{emiAmount.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* ─── Price ─── */}
              <div className="flex items-center justify-between mb-5 pb-4 border-b border-navy-100">
                <div>
                  <p className="text-navy-500 text-xs">Total Amount</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-navy-900 font-serif">₹{packagePrice.toLocaleString()}</span>
                    <span className="text-navy-400 line-through text-sm">₹35,000</span>
                  </div>
                  {emiEnabled && <p className="text-emerald-600 text-xs font-semibold mt-0.5">or ₹{emiAmount.toLocaleString()}/mo × 3 at 0% interest</p>}
                </div>
                <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-extrabold rounded-lg border border-emerald-200">Save ₹10,001</span>
              </div>

              <button onClick={() => setStep(2)} className="w-full py-4 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-sm rounded-xl hover:from-gold-400 hover:to-gold-300 transition-all shadow-lg shadow-gold-500/20">
                Proceed to Payment →
              </button>
            </>
          )}

          {step === 2 && (
            <>
              {/* ─── Payment Form ─── */}
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-navy-700 text-xs font-bold mb-1.5">Full Name</label>
                  <input type="text" placeholder="Enter your full name" className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/30 transition-all" />
                </div>
                <div>
                  <label className="block text-navy-700 text-xs font-bold mb-1.5">Mobile Number</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400 text-sm font-semibold">+91</span>
                    <input type="tel" placeholder="Enter mobile number" className="w-full pl-12 pr-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/30 transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-navy-700 text-xs font-bold mb-1.5">Email Address</label>
                  <input type="email" placeholder="your@email.com" className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/30 transition-all" />
                </div>
                <div>
                  <label className="block text-navy-700 text-xs font-bold mb-1.5">Patient Address (for Home Visits)</label>
                  <textarea placeholder="Enter complete address in Patna" rows={2} className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/30 transition-all resize-none" />
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 mb-5 p-3 bg-navy-50/40 rounded-xl border border-navy-100">
                {[
                  { icon: <IconLock size={14} className="text-navy-500" />, label: "SSL Secured" },
                  { icon: <IconCreditCard size={14} className="text-navy-500" />, label: "Razorpay" },
                  { icon: <IconShieldCheck size={14} className="text-navy-500" />, label: "HIPAA" },
                ].map((b) => (
                  <div key={b.label} className="flex items-center gap-1.5 text-navy-500 text-[10px] font-semibold">
                    <span>{b.icon}</span>{b.label}
                  </div>
                ))}
              </div>

              <div className="bg-navy-900 rounded-xl p-4 mb-5 text-center">
                <p className="text-navy-300 text-xs mb-1">{emiEnabled ? "First EMI payment" : "Total payable now"}</p>
                <p className="text-white text-3xl font-extrabold font-serif">₹{emiEnabled ? emiAmount.toLocaleString() : packagePrice.toLocaleString()}</p>
                {emiEnabled && <p className="text-gold-400 text-[111px] font-semibold mt-1">0% Interest • 3 monthly instalments</p>}
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 py-3.5 border-2 border-navy-200 text-navy-700 font-bold text-sm rounded-xl hover:bg-navy-50 transition-all">← Back</button>
                <button onClick={() => setStep(3)} className="flex-[2] py-3.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-sm rounded-xl hover:from-gold-400 hover:to-gold-300 transition-all shadow-lg shadow-gold-500/20 flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  Pay Securely
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <div className="text-center py-6">
              <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h3 className="text-2xl font-extrabold text-navy-900 font-serif mb-2">Booking Confirmed! 🎉</h3>
              <p className="text-navy-500 text-sm leading-relaxed max-w-sm mx-auto mb-6">
                Your SCI/Stroke Recovery Plan has been booked. Our clinical coordinator will call you within <strong className="text-navy-800">30 minutes</strong> to schedule your first session.
              </p>
              <div className="bg-navy-50/60 rounded-xl p-4 mb-6 border border-navy-100 text-left">
                <div className="space-y-2 text-[13px]">
                  <div className="flex justify-between"><span className="text-navy-500">Plan:</span><span className="text-navy-900 font-bold">SCI / Stroke Recovery</span></div>
                  <div className="flex justify-between"><span className="text-navy-500">Duration:</span><span className="text-navy-900 font-bold">15 Days</span></div>
                  <div className="flex justify-between"><span className="text-navy-500">Amount:</span><span className="text-navy-900 font-bold">₹{emiEnabled ? `${emiAmount.toLocaleString()}/mo × 3` : packagePrice.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-navy-500">Booking ID:</span><span className="text-navy-900 font-bold">UR-{Date.now().toString().slice(-6)}</span></div>
                </div>
              </div>
              <button onClick={onClose} className="w-full py-3.5 bg-navy-900 text-white font-bold text-sm rounded-xl hover:bg-navy-800 transition-all">Close</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}