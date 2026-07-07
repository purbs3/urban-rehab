"use client";
import { useState } from "react";

export default function CampFollowUpModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1); // 1: Search Form, 2: Record Found

    if (!isOpen) return null;

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate database search for Camp Patient
        setTimeout(() => {
            setLoading(false);
            setStep(2);
        }, 1500);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" onClick={onClose} />

            <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 sm:p-8 modal-in overflow-hidden">
                <button onClick={onClose} className="absolute top-4 right-4 text-navy-400 hover:text-navy-900 bg-navy-50 w-8 h-8 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>

                {step === 1 ? (
                    <>
                        <div className="w-12 h-12 bg-gold-50 text-gold-600 rounded-xl flex items-center justify-center mb-5 border border-gold-100">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg>
                        </div>
                        <h3 className="text-2xl font-extrabold font-serif text-navy-900 mb-2">Find Camp Record</h3>
                        <p className="text-navy-500 text-xs mb-6 leading-relaxed">Attended our offline physiotherapy camp? Enter your details to access your digital recovery dashboard.</p>

                        <form onSubmit={handleSearch} className="space-y-4">
                            <div>
                                <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-wider mb-1">Camp ID or Mobile Number</label>
                                <input type="text" required className="w-full px-4 py-3.5 bg-navy-50/50 border border-navy-100 rounded-xl text-sm focus:outline-none focus:border-gold-400" placeholder="e.g. +91 9876543210" />
                            </div>
                            <button type="submit" disabled={loading} className="w-full py-4 bg-navy-900 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg hover:bg-gold-400 hover:text-navy-900 transition-all flex items-center justify-center gap-2">
                                {loading ? "Searching Database..." : "Access My Record"}
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="text-center py-4 fade-in-up">
                        <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <h4 className="text-navy-900 font-extrabold text-lg mb-1">Record Found!</h4>
                        <p className="text-navy-500 text-xs mb-6">Welcome back. Your clinical assessment from the Patna Camp has been digitized.</p>

                        <div className="bg-navy-50 border border-navy-100 rounded-2xl p-4 text-left mb-6">
                            <p className="text-[10px] font-bold text-navy-400 uppercase tracking-wider mb-1">Patient Name</p>
                            <p className="text-sm font-bold text-navy-900 mb-3">Rahul Kumar</p>
                            <p className="text-[10px] font-bold text-navy-400 uppercase tracking-wider mb-1">Diagnosis</p>
                            <p className="text-sm font-bold text-navy-900">Lumbar Spondylosis (L4-L5)</p>
                        </div>

                        <a href="/patient/dashboard" className="w-full inline-flex justify-center py-4 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-gold-500/20">
                            Go to Dashboard
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}