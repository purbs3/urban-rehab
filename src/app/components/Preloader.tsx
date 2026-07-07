"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
    const [loading, setLoading] = useState(true);
    const [fadeOut, setFadeOut] = useState(false);

    useEffect(() => {
        // 2 सेकंड तक ब्रांडिंग दिखाएंगे, फिर फेड आउट
        const fadeTimer = setTimeout(() => {
            setFadeOut(true);
        }, 2000);

        // 2.5 सेकंड में पूरी तरह हटा देंगे
        const removeTimer = setTimeout(() => {
            setLoading(false);
        }, 2500);

        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(removeTimer);
        };
    }, []);

    if (!loading) return null;

    return (
        <div
            className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-navy-950 transition-all duration-700 ease-in-out ${fadeOut ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
                }`}
        >
            {/* ─── Urban Company Style Minimal Logo ─── */}
            <div className="relative flex flex-col items-center justify-center">

                {/* बैकग्राउंड का हल्का सा एम्बिएंट ग्लो (Trust & Medical Feel) */}
                <div className="absolute w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>

                {/* मेन लोगो बॉक्स (UC स्टाइलRounded Square) */}
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-2xl sm:rounded-3xl shadow-2xl flex items-center justify-center mb-6 overflow-hidden transform transition-transform duration-1000 animate-logo-scale">
                    {/* अगर आपके पास असली लोगो है, तो इसे अनकमेंट करें: */}
                    <img src="/urban-rehab-logo.png" alt="Urban Rehab" className="w-14 h-14 object-contain brightness-130 contrast-45" />


                    {/* ऊपर से नीचे जाने वाली शाइन (Glossy Effect) */}
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer"></div>
                </div>

                {/* ─── ब्रांड का नाम (Clean Typography) ─── */}
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-widest uppercase flex gap-2">
                    Urban <span className="text-gold-400">Rehab</span>
                </h1>
                <p className="text-emerald-400 text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase mt-2 opacity-80">
                    NPRC Global
                </p>

                {/* ─── मिनिमल प्रोग्रेस लाइन (Urban Company Style) ─── */}
                <div className="absolute -bottom-16 w-32 h-[2px] bg-navy-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gold-400 w-full animate-loading-slide rounded-full"></div>
                </div>

            </div>
        </div>
    );
}