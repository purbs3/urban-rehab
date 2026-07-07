"use client";

import { useState, useEffect } from "react";

export default function PatientDashboard() {
    const [painModalOpen, setPainModalOpen] = useState(false);
    const [painScore, setPainScore] = useState(5);
    const [coins, setCoins] = useState(150);
    const [streak, setStreak] = useState(6);
    const [videoCompleted, setVideoCompleted] = useState(false);
    const [showRewardAnim, setShowRewardAnim] = useState(false);

    // जैसे ही पेशेंट डैशबोर्ड खोलेगा, अगर हफ्ते का चेक-इन पेंडिंग है तो मोडल खुल जाएगा
    useEffect(() => {
        const checkInPending = true; // इसे डेटाबेस से सिंक करेंगे
        if (checkInPending) {
            setTimeout(() => setPainModalOpen(true), 1500);
        }
    }, []);

    // एक्सरसाइज़ पूरी होने पर कॉइन्स और स्ट्रीक अपडेट करने का लॉजिक
    const handleExerciseComplete = () => {
        setVideoCompleted(true);
        setCoins(prev => prev + 50);
        setStreak(prev => prev + 1);
        setShowRewardAnim(true);
        setTimeout(() => setShowRewardAnim(false), 3000);
    };

    const submitPainScore = () => {
        // यहाँ API कॉल होगा जो 'Smart Triage' और एडमिन डैशबोर्ड पर डेटा भेजेगा
        console.log("Pain score recorded:", painScore);
        setPainModalOpen(false);
    };

    return (
        <div className="min-h-screen bg-navy-50/50 pb-20">

            {/* ─── HEADER ─── */}
            <header className="h-20 bg-navy-950 px-6 sm:px-10 flex items-center justify-between shadow-xl">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gold-400 rounded-xl flex items-center justify-center shadow-lg shadow-gold-500/20">
                        <svg className="w-6 h-6 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </div>
                    <div>
                        <h1 className="text-white font-extrabold text-lg font-serif">Welcome, Rahul</h1>
                        <p className="text-gold-400/80 text-[10px] font-bold tracking-widest uppercase">Urban Care+ Active</p>
                    </div>
                </div>

                {/* Urban Coins Wallet */}
                <div className="flex items-center gap-2 bg-navy-900 border border-gold-400/30 px-4 py-2 rounded-xl">
                    <svg className="w-5 h-5 text-gold-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 100-16 8 8 0 000 16zm-1-5h2v2h-2v-2zm0-8h2v6h-2V7z" /> {/* Coin Icon */}
                    </svg>
                    <span className="text-white font-black">{coins}</span>
                    <span className="text-navy-400 text-[10px] font-bold uppercase hidden sm:block">Pts</span>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid lg:grid-cols-12 gap-8">

                {/* ─── LEFT COLUMN: HEP PLAYER (8 Cols) ─── */}
                <div className="lg:col-span-8 space-y-6">
                    <div className="bg-white rounded-3xl p-6 border border-navy-100 shadow-xl relative overflow-hidden">
                        {showRewardAnim && (
                            <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 backdrop-blur-sm transition-all modal-in">
                                <div className="text-center">
                                    <div className="w-20 h-20 bg-gold-400 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce shadow-lg shadow-gold-500/40">
                                        <svg className="w-10 h-10 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <h3 className="text-navy-900 font-extrabold text-2xl font-serif">+50 Urban Coins!</h3>
                                    <p className="text-navy-500 font-bold">Awesome job on your recovery today.</p>
                                </div>
                            </div>
                        )}

                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-extrabold text-navy-900 font-serif">Today's Protocol: Knee Stabilization</h2>
                            <span className="px-3 py-1 bg-navy-50 text-navy-600 text-[10px] font-extrabold rounded-md uppercase tracking-wide border border-navy-100">Day 12 of 21</span>
                        </div>

                        {/* Custom Clean YouTube Wrapper */}
                        <div className="relative w-full aspect-video bg-navy-950 rounded-2xl overflow-hidden shadow-inner border border-navy-800 group">
                            <iframe
                                src="https://www.youtube.com/embed/dQw4w9WgXcQ?controls=0&rel=0&modestbranding=1"
                                title="HEP Video"
                                className="w-full h-full opacity-90 group-hover:opacity-100 transition-opacity"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                            {/* Optional: Add custom play overlays here to hide YT branding completely */}
                        </div>

                        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-navy-100 pt-6">
                            <p className="text-sm text-navy-500 font-medium leading-relaxed">
                                Complete 3 sets of 15 repetitions. Ensure your back is straight and movements are slow.
                            </p>
                            <button
                                onClick={handleExerciseComplete}
                                disabled={videoCompleted}
                                className={`shrink-0 px-8 py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center gap-2 ${videoCompleted ? 'bg-emerald-500 text-white shadow-emerald-500/30' : 'bg-navy-900 text-white hover:bg-gold-400 hover:text-navy-900 hover:shadow-gold-500/30'}`}
                            >
                                {videoCompleted ? (
                                    <><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg> Completed</>
                                ) : (
                                    "Mark as Done"
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* ─── RIGHT COLUMN: GAMIFICATION & STREAK (4 Cols) ─── */}
                <div className="lg:col-span-4 space-y-6">

                    {/* STREAK WIDGET */}
                    <div className="bg-gradient-to-br from-navy-900 to-navy-950 rounded-3xl p-6 shadow-xl border border-gold-400/20 relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 w-32 h-32 bg-gold-400/10 rounded-full blur-2xl"></div>

                        <h3 className="text-white font-extrabold text-sm uppercase tracking-wider mb-6 flex items-center gap-2">
                            <svg className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            Consistency Streak
                        </h3>

                        <div className="flex items-end gap-3 mb-6">
                            <span className="text-5xl font-black font-serif text-gold-400">{streak}</span>
                            <span className="text-navy-300 font-medium mb-1">Days in a row</span>
                        </div>

                        {/* Week Progress Nodes */}
                        <div className="flex justify-between items-center relative">
                            <div className="absolute left-0 right-0 h-1 bg-navy-800 top-1/2 -translate-y-1/2 z-0"></div>
                            {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                                <div key={day} className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-extrabold border-2 transition-all ${day <= streak ? 'bg-gold-400 border-gold-400 text-navy-900 shadow-[0_0_10px_rgba(201,162,39,0.5)]' : 'bg-navy-900 border-navy-700 text-navy-500'}`}>
                                    {day < streak ? <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg> : day}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* BADGES WIDGET */}
                    <div className="bg-white rounded-3xl p-6 border border-navy-100 shadow-xl">
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="text-navy-900 font-extrabold text-sm uppercase tracking-wider">Your Badges</h3>
                            <a href="/shop" className="text-[10px] font-bold text-gold-600 uppercase hover:underline">Redeem Coins →</a>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Unlocked Badge */}
                            <div className={`p-4 rounded-2xl border-2 transition-all ${streak >= 7 ? 'border-gold-400 bg-gold-50/50' : 'border-navy-50 bg-navy-50/50 opacity-60'}`}>
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${streak >= 7 ? 'bg-gold-400 text-navy-900 shadow-md' : 'bg-navy-200 text-navy-400'}`}>
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
                                </div>
                                <h4 className="text-xs font-bold text-navy-900">Recovery Master</h4>
                                <p className="text-[9px] text-navy-500 mt-1">7 Days continuous streak</p>
                            </div>

                            {/* Locked Badge */}
                            <div className="p-4 rounded-2xl border-2 border-navy-50 bg-navy-50/50 opacity-60 grayscale">
                                <div className="w-12 h-12 rounded-full bg-navy-200 text-navy-400 flex items-center justify-center mb-3">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                                </div>
                                <h4 className="text-xs font-bold text-navy-900">Pain Free Zone</h4>
                                <p className="text-[9px] text-navy-500 mt-1">Pain score below 3</p>
                            </div>
                        </div>
                    </div>

                </div>
            </main>

            {/* ─── WEEKLY PAIN SCALE MODAL ─── */}
            {painModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" onClick={() => setPainModalOpen(false)} />

                    <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 modal-in text-center overflow-hidden">
                        <div className="w-16 h-16 bg-navy-50 text-navy-900 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                        </div>

                        <h3 className="text-2xl font-extrabold font-serif text-navy-900 mb-2">How is your pain today?</h3>
                        <p className="text-navy-500 text-sm mb-8">This helps your therapist track your recovery progress.</p>

                        <div className="mb-8 px-4">
                            <span className={`text-5xl font-black font-serif transition-colors ${painScore >= 8 ? 'text-red-500' : painScore >= 4 ? 'text-amber-500' : 'text-emerald-500'}`}>
                                {painScore}
                            </span>
                            <span className="text-navy-300 font-bold"> / 10</span>

                            <input
                                type="range"
                                min="1"
                                max="10"
                                value={painScore}
                                onChange={(e) => setPainScore(parseInt(e.target.value))}
                                className="w-full mt-6 h-2 bg-navy-100 rounded-lg appearance-none cursor-pointer accent-navy-900"
                            />
                            <div className="flex justify-between text-[10px] font-bold text-navy-400 mt-2 uppercase tracking-wide">
                                <span>Mild</span>
                                <span>Moderate</span>
                                <span>Severe</span>
                            </div>
                        </div>

                        <button
                            onClick={submitPainScore}
                            className="w-full py-4 bg-navy-900 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg hover:bg-gold-400 hover:text-navy-900 transition-all"
                        >
                            Submit Check-in
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}