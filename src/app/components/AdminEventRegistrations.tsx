"use client";

import { useState, useEffect } from "react";

// 🟢 डमी डेटा (इसे बाद में API से जोड़ेंगे)
const MOCK_REGISTRATIONS = [
    {
        id: 1,
        athleteName: "Rahul Kumar",
        event: "Taekwondo Championship 2026",
        category: "Under 65kg (Senior)",
        passType: "VIP Recovery Pass",
        status: "cleared",
        payment: "paid",
        date: "2026-06-15",
    },
    {
        id: 2,
        athleteName: "Priya Sharma",
        event: "Taekwondo Championship 2026",
        category: "Under 55kg (Junior)",
        passType: "Standard Medical",
        status: "observation",
        payment: "pending",
        date: "2026-06-16",
    },
    {
        id: 3,
        athleteName: "FC Strikers (Team)",
        event: "Turf Arena Weekend League",
        category: "Football (Open)",
        passType: "Team Screening Pass",
        status: "cleared",
        payment: "paid",
        date: "2026-07-02",
    },
    {
        id: 4,
        athleteName: "Amit Singh",
        event: "Corporate Marathon",
        category: "10K Run",
        passType: "Pre-Run Assessment",
        status: "injured",
        payment: "paid",
        date: "2026-07-10",
    }
];

export default function AdminEventRegistrations() {
    const [registrations, setRegistrations] = useState(MOCK_REGISTRATIONS);
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);

    // लोडिंग का इफ़ेक्ट दिखाने के लिए
    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    // 🟢 डायनामिक सर्च और फ़िल्टर लॉजिक
    const filteredData = registrations.filter(reg => {
        const matchesFilter = activeFilter === "all"
            ? true
            : activeFilter === "taekwondo"
                ? reg.event.toLowerCase().includes("taekwondo")
                : reg.event.toLowerCase().includes("turf");

        const matchesSearch = reg.athleteName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            reg.event.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "cleared":
                return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-700 border border-green-200 text-[10px] font-extrabold rounded-lg uppercase tracking-wider"><svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg> Medically Cleared</span>;
            case "injured":
                return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-red-50 text-red-700 border border-red-200 text-[10px] font-extrabold rounded-lg uppercase tracking-wider"><svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg> Injured (No Play)</span>;
            case "observation":
                return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-orange-50 text-orange-700 border border-orange-200 text-[10px] font-extrabold rounded-lg uppercase tracking-wider"><svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg> Under Observation</span>;
            default:
                return null;
        }
    };

    return (
        <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500">

            {/* ─── 1. METRICS CARDS (Auto-Responsive Grid) ─── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                <div className="bg-white p-5 lg:p-6 rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col justify-center">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gold-50 rounded-2xl flex items-center justify-center text-gold-600 border border-gold-100 shrink-0">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        </div>
                        <div>
                            <p className="text-[11px] font-extrabold text-navy-400 uppercase tracking-widest">Total Athletes</p>
                            <h3 className="text-2xl font-black text-navy-900 mt-1">1,248</h3>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-5 lg:p-6 rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col justify-center">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-navy-50 rounded-2xl flex items-center justify-center text-navy-600 border border-navy-100 shrink-0">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        </div>
                        <div>
                            <p className="text-[11px] font-extrabold text-navy-400 uppercase tracking-widest">Active Events</p>
                            <h3 className="text-2xl font-black text-navy-900 mt-1">3</h3>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-5 lg:p-6 rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col justify-center">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 border border-orange-100 shrink-0">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        </div>
                        <div>
                            <p className="text-[11px] font-extrabold text-navy-400 uppercase tracking-widest">Passes Issued</p>
                            <h3 className="text-2xl font-black text-navy-900 mt-1">892</h3>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-5 lg:p-6 rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col justify-center">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 border border-green-100 shrink-0">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <div>
                            <p className="text-[11px] font-extrabold text-navy-400 uppercase tracking-widest">Medical Clearances</p>
                            <h3 className="text-2xl font-black text-navy-900 mt-1">840</h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* ─── 2. MAIN TABLE SECTION ─── */}
            <div className="bg-white rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col">

                {/* Header & Controls */}
                <div className="p-5 lg:p-6 border-b border-navy-50 space-y-4 sm:space-y-0 sm:flex sm:items-center sm:justify-between">
                    <h3 className="text-navy-900 font-extrabold text-lg font-serif">Event Registrations</h3>

                    <div className="flex flex-col sm:flex-row gap-3">
                        {/* Search Bar */}
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="w-4 h-4 text-navy-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                            </div>
                            <input
                                type="text"
                                placeholder="Search athletes or events..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full sm:w-64 pl-9 pr-4 py-2 bg-navy-50/50 border border-navy-200 rounded-xl text-xs font-bold focus:outline-none focus:border-gold-500 focus:bg-white transition-colors"
                            />
                        </div>

                        {/* Segmented Filter */}
                        <div className="flex p-1 bg-navy-50 border border-navy-100 rounded-xl">
                            <button onClick={() => setActiveFilter("all")} className={`px-4 py-1.5 rounded-lg text-[11px] font-extrabold uppercase tracking-wider transition-all duration-200 ${activeFilter === "all" ? "bg-white text-navy-900 shadow-sm border border-navy-100/50" : "text-navy-400 hover:text-navy-700"}`}>
                                All
                            </button>
                            <button onClick={() => setActiveFilter("taekwondo")} className={`px-4 py-1.5 rounded-lg text-[11px] font-extrabold uppercase tracking-wider transition-all duration-200 ${activeFilter === "taekwondo" ? "bg-white text-navy-900 shadow-sm border border-navy-100/50" : "text-navy-400 hover:text-navy-700"}`}>
                                Taekwondo
                            </button>
                            <button onClick={() => setActiveFilter("turf")} className={`px-4 py-1.5 rounded-lg text-[11px] font-extrabold uppercase tracking-wider transition-all duration-200 ${activeFilter === "turf" ? "bg-white text-navy-900 shadow-sm border border-navy-100/50" : "text-navy-400 hover:text-navy-700"}`}>
                                Turf Arena
                            </button>
                        </div>
                    </div>
                </div>

                {/* Table Content (Mobile Scrollable) */}
                <div className="overflow-x-auto min-h-[400px]">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center h-[400px] text-navy-400">
                            <svg className="animate-spin w-8 h-8 mb-4 text-gold-500" fill="none" viewBox="0 0 24 24"><circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-80" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                            <span className="text-[11px] font-extrabold tracking-widest uppercase">Loading Events...</span>
                        </div>
                    ) : filteredData.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-[400px] text-navy-400">
                            <div className="w-16 h-16 mb-4 bg-navy-50 rounded-2xl flex items-center justify-center border border-navy-100">
                                <svg className="w-8 h-8 text-navy-300" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
                            </div>
                            <span className="text-sm font-bold text-navy-500">No registrations match your filter.</span>
                        </div>
                    ) : (
                        <div className="min-w-[900px]">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-navy-50/30 text-navy-400 text-[10px] font-extrabold uppercase tracking-widest border-b border-navy-50">
                                        <th className="px-6 py-4">Athlete / Team Name</th>
                                        <th className="px-6 py-4">Event Details</th>
                                        <th className="px-6 py-4">Medical Pass</th>
                                        <th className="px-6 py-4">Clearance Status</th>
                                        <th className="px-6 py-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-navy-50/50 text-sm text-navy-700">
                                    {filteredData.map((reg) => (
                                        <tr key={reg.id} className="hover:bg-navy-50/40 transition-colors group">
                                            <td className="px-6 py-4">
                                                <div className="font-extrabold text-navy-900">{reg.athleteName}</div>
                                                <div className="text-xs font-semibold text-navy-400 mt-0.5">{reg.category}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-navy-700">{reg.event}</div>
                                                <div className="text-[10px] font-extrabold uppercase tracking-wider text-navy-400 mt-1">{new Date(reg.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <svg className="w-4 h-4 text-gold-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" /></svg>
                                                    <span className="font-bold text-navy-800 text-xs">{reg.passType}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                {getStatusBadge(reg.status)}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button onClick={() => setIsModalOpen(true)} className="px-4 py-2 bg-navy-50 text-navy-600 hover:bg-gold-400 hover:text-navy-900 rounded-lg text-[10px] font-extrabold uppercase tracking-wider transition-colors shadow-sm">
                                                    View / Edit
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* ─── 3. ACTION MODAL (Add / Edit Registration) ─── */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 backdrop-blur-sm p-4">
                    <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="bg-navy-900 p-6 flex justify-between items-center">
                            <div>
                                <h2 className="text-xl font-extrabold text-white font-serif">Event Registration</h2>
                                <p className="text-navy-300 text-xs mt-1">Manage athlete medical clearance & passes</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="text-navy-300 hover:text-white transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        <div className="p-6 space-y-5">

                            <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2 sm:col-span-1">
                                    <label className="block text-[10px] font-extrabold text-navy-400 uppercase tracking-widest mb-2">Athlete Name</label>
                                    <input type="text" defaultValue="Rahul Kumar" className="w-full px-4 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-sm font-bold focus:outline-none focus:border-gold-500" />
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <label className="block text-[10px] font-extrabold text-navy-400 uppercase tracking-widest mb-2">Weight / Category</label>
                                    <input type="text" defaultValue="Under 65kg" className="w-full px-4 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-sm font-bold focus:outline-none focus:border-gold-500" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[10px] font-extrabold text-navy-400 uppercase tracking-widest mb-2">Select Event</label>
                                <select className="w-full px-4 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-sm font-bold focus:outline-none focus:border-gold-500">
                                    <option>National Taekwondo Championship 2026</option>
                                    <option>Turf Arena Corporate League</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2 sm:col-span-1">
                                    <label className="block text-[10px] font-extrabold text-navy-400 uppercase tracking-widest mb-2">Medical Clearance</label>
                                    <select className="w-full px-4 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-sm font-bold focus:outline-none focus:border-gold-500">
                                        <option value="cleared">Medically Cleared</option>
                                        <option value="observation">Under Observation</option>
                                        <option value="injured">Injured (No Play)</option>
                                    </select>
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <label className="block text-[10px] font-extrabold text-navy-400 uppercase tracking-widest mb-2">Pass Type</label>
                                    <select className="w-full px-4 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-sm font-bold focus:outline-none focus:border-gold-500">
                                        <option>VIP Recovery Pass</option>
                                        <option>Standard Screening</option>
                                    </select>
                                </div>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3.5 bg-navy-50 text-navy-600 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-navy-100 transition-colors">
                                    Cancel
                                </button>
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 transition-all">
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}