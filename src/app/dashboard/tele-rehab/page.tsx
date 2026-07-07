"use client";

import { useState } from "react";
import VideoPlayer from "@/app/components/VideoPlayer"; // पाथ चेक कर लें

// डमी डेटा (असल में यह आपके डेटाबेस से आएगा)
const appointments = [
    {
        id: "APT-101",
        patientName: "Rahul Kumar",
        condition: "Post-Stroke Rehab",
        time: "10:00 AM",
        date: "Today",
        type: "video",
        // यह URL Daily.co की API से जनरेट होकर डेटाबेस में सेव होगा
        roomUrl: "https://your-domain.daily.co/test-room-123",
        status: "scheduled"
    },
    {
        id: "APT-102",
        patientName: "Sneha Singh",
        condition: "ACL Tear Recovery",
        time: "02:30 PM",
        date: "Today",
        type: "video",
        roomUrl: "https://your-domain.daily.co/test-room-456",
        status: "scheduled"
    }
];

export default function TeleRehabDashboard() {
    const [activeCallUrl, setActiveCallUrl] = useState<string | null>(null);

    // जब वीडियो कॉल चल रही हो, तो डैशबोर्ड छिपा दें और सिर्फ प्लेयर दिखाएं
    if (activeCallUrl) {
        return (
            <div className="min-h-screen bg-navy-50 p-4 md:p-8">
                <div className="max-w-6xl mx-auto">
                    <VideoPlayer
                        roomUrl={activeCallUrl}
                        onLeave={() => setActiveCallUrl(null)}
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-navy-50 py-10 px-4 sm:px-6">
            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h1 className="text-3xl font-extrabold font-serif text-navy-900 mb-2">Tele-Rehab Consultations</h1>
                        <p className="text-navy-500 text-sm">Manage and join your online video sessions securely.</p>
                    </div>
                    <div className="hidden sm:flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-lg text-xs font-bold">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        System Ready
                    </div>
                </div>

                {/* Appointment Cards */}
                <div className="grid md:grid-cols-2 gap-6">
                    {appointments.map((apt) => (
                        <div key={apt.id} className="bg-white rounded-2xl p-6 border border-navy-100 shadow-xl hover:shadow-2xl transition-shadow flex flex-col h-full">

                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <span className="text-[10px] font-extrabold text-gold-600 uppercase tracking-widest bg-gold-50 px-2 py-1 rounded-md mb-2 inline-block">
                                        {apt.condition}
                                    </span>
                                    <h3 className="text-xl font-bold text-navy-900">{apt.patientName}</h3>
                                    <p className="text-xs text-navy-400 mt-1">ID: {apt.id}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-navy-900">{apt.time}</p>
                                    <p className="text-xs text-navy-500">{apt.date}</p>
                                </div>
                            </div>

                            <div className="mt-auto pt-6 border-t border-navy-50 flex items-center justify-between">
                                <div className="flex items-center gap-2 text-xs text-navy-500">
                                    <svg className="w-4 h-4 text-navy-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                                    Encrypted Session
                                </div>

                                {/* 🔴 Join Video Call Button 🔴 */}
                                <button
                                    onClick={() => setActiveCallUrl(apt.roomUrl)}
                                    className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-400 text-white font-extrabold text-xs uppercase tracking-widest rounded-xl shadow-lg shadow-emerald-500/30 hover:from-emerald-400 hover:to-emerald-300 transition-all flex items-center gap-2"
                                >
                                    Join Call
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                </button>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}