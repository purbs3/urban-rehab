"use client";
import { useState } from "react";
import { useLanguage } from "@/lib/i18n"; // लैंग्वेज हुक इम्पोर्ट किया

export default function PainSliderModal({ isOpen, onClose, patientMobile }: { isOpen: boolean; onClose: () => void; patientMobile: string }) {
    const [painScore, setPainScore] = useState(5);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");
    const { lang } = useLanguage(); // भाषा की स्टेट निकाली

    if (!isOpen) return null;

    // भाषा और स्कोर के आधार पर डायनामिक टेक्स्ट और कलर्स सेट करने का लॉजिक
    const getPainCharacteristics = (score: number, currentLang: string) => {
        if (score <= 3) return {
            text: currentLang === "en" ? "Mild Pain (Tolerable)" : "हल्का दर्द (बर्दाश्त करने योग्य)",
            color: "text-emerald-500",
            bg: "bg-emerald-50"
        };
        if (score <= 7) return {
            text: currentLang === "en" ? "Moderate Pain (Distressing)" : "मध्यम दर्द (परेशानी हो रही है)",
            color: "text-amber-500",
            bg: "bg-amber-50"
        };
        return {
            text: currentLang === "en" ? "Severe Pain (Requires Attention)" : "अत्यधिक दर्द (तुरंत ध्यान देने की ज़रूरत)",
            color: "text-red-500",
            bg: "bg-red-50"
        };
    };

    const characteristics = getPainCharacteristics(painScore, lang);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/patient/pain-log", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ patientMobile, painScore }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || (lang === "en" ? "Failed to log score" : "स्कोर सेव करने में विफल"));

            setSuccess(true);
            setTimeout(() => {
                setSuccess(false);
                onClose();
            }, 2000);
        } catch (err: any) {
            setError(err.message || (lang === "en" ? "Something went wrong." : "कुछ गलत हो गया।"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 sm:p-8 modal-in overflow-hidden" onClick={(e) => e.stopPropagation()}>

                {/* Top Decorative bar */}
                <div className={`absolute top-0 left-0 right-0 h-2 transition-colors duration-300 ${painScore <= 3 ? "bg-emerald-500" : painScore <= 7 ? "bg-amber-500" : "bg-red-500"}`} />

                {!success ? (
                    <>
                        <div className="text-center mb-6">
                            {/* इमोजी की जगह प्रीमियम SVG आइकॉन */}
                            <div className="w-12 h-12 mx-auto bg-navy-50 text-navy-900 rounded-xl flex items-center justify-center mb-3">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                            </div>
                            <h3 className="text-navy-900 font-extrabold text-xl font-serif">
                                {lang === "en" ? "Weekly Progress Check" : "साप्ताहिक प्रगति जांच"}
                            </h3>
                            <p className="text-navy-400 text-xs mt-1">
                                {lang === "en" ? "How is your pain level compared to last week?" : "आपका दर्द का स्तर पिछले हफ्ते के मुकाबले अभी कैसा है?"}
                            </p>
                        </div>

                        {error && (
                            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl mb-4 font-medium">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Big Score Render */}
                            <div className={`p-4 rounded-2xl text-center transition-colors duration-300 ${characteristics.bg}`}>
                                <span className={`text-5xl font-serif font-black block ${characteristics.color}`}>{painScore}</span>
                                <span className="text-[10px] font-bold text-navy-400 uppercase tracking-wider block mt-1">
                                    {lang === "en" ? "Current Scale (1-10)" : "वर्तमान स्केल (1-10)"}
                                </span>
                                <p className={`text-xs font-bold mt-2 ${characteristics.color}`}>{characteristics.text}</p>
                            </div>

                            {/* Slider Input */}
                            <div className="space-y-2">
                                <input
                                    type="range"
                                    min="1"
                                    max="10"
                                    value={painScore}
                                    onChange={(e) => setPainScore(parseInt(e.target.value))}
                                    className="w-full h-2.5 bg-navy-100 rounded-lg appearance-none cursor-pointer accent-gold-500 select-none"
                                />
                                <div className="flex justify-between text-[10px] font-extrabold text-navy-400 px-1">
                                    <span>{lang === "en" ? "1 (No Pain)" : "1 (कोई दर्द नहीं)"}</span>
                                    <span>{lang === "en" ? "5 (Moderate)" : "5 (मध्यम)"}</span>
                                    <span>{lang === "en" ? "10 (Unbearable)" : "10 (असहनीय)"}</span>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-3">
                                <button type="button" onClick={onClose} className="flex-1 py-3.5 border-2 border-navy-200 text-navy-700 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-navy-50 transition-all">
                                    {lang === "en" ? "Skip" : "छोड़ें"}
                                </button>
                                <button type="submit" disabled={loading} className="flex-[2] py-3.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-xs tracking-wider uppercase rounded-xl shadow-lg shadow-gold-500/15 transition-all hover:from-gold-400 hover:to-gold-300 disabled:opacity-50">
                                    {loading
                                        ? (lang === "en" ? "Submitting..." : "सबमिट हो रहा है...")
                                        : (lang === "en" ? "Log Progress" : "प्रगति दर्ज करें")}
                                </button>
                            </div>
                        </form>
                    </>
                ) : (
                    <div className="text-center py-8">
                        {/* सक्सेस आइकॉन SVG */}
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h4 className="text-navy-900 font-extrabold text-lg font-serif">
                            {lang === "en" ? "Data Synced Successfully!" : "डेटा सिंक हो गया है!"}
                        </h4>
                        <p className="text-navy-500 text-xs mt-2 leading-relaxed">
                            {lang === "en"
                                ? "Your progress score has been securely sent to Dr. Purab Sinha's clinical team."
                                : "आपका प्रोग्रेस स्कोर सुरक्षित रूप से डॉ. पूरब सिन्हा की क्लीनिकल टीम को भेज दिया गया है।"}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}