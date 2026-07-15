"use client";

import { useState, useEffect, useCallback } from "react";
import AddPatientModal from "../components/AddPatientModal";
import TurfArenaMetrics from "../components/TurfArenaMetrics";
import AdminWhatsAppAlerts from "../components/AdminWhatsAppAlerts";
import AdminTeleRehabPanel from "../components/AdminTeleRehabPanel";

type Patient = {
    id: number;
    name: string;
    mobile: string;
    role: string;
    b2bPartner: string | null;
    createdAt: string;
};

export default function AdminDashboard() {
    const [patients, setPatients] = useState<Patient[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("all");
    const [modalOpen, setModalOpen] = useState(false);

    // मरीजों की लिस्ट फेच करने का फंक्शन
    const fetchPatients = useCallback(async () => {
        setLoading(true);
        try {
            const url = activeTab === "all" ? "/api/admin/patients" : `/api/admin/patients?b2bPartner=${activeTab}`;
            const res = await fetch(url);
            const data = await res.json();
            if (data.success) {
                setPatients(data.patients);
            }
        } catch (err) {
            console.error("Failed to load patients:", err);
        } finally {
            setLoading(false);
        }
    }, [activeTab]);

    useEffect(() => {
        fetchPatients();
    }, [fetchPatients]);

    return (
        <div className="flex h-screen bg-navy-50 overflow-hidden font-sans">

            {/* ─── 1. SIDEBAR (लेफ्ट नेविगेशन) ─── */}
            <aside className="w-64 bg-navy-950 border-r border-navy-800 flex flex-col hidden lg:flex shrink-0">
                <div className="h-20 flex items-center px-6 border-b border-navy-800/50">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mr-3 shadow-lg shadow-gold-500/20">
                        <span className="text-navy-900 font-extrabold text-sm font-serif">U</span>
                    </div>
                    <span className="text-white font-extrabold tracking-widest font-serif text-lg">URBAN<span className="text-gold-400">.</span></span>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                    <a href="#" className="flex items-center gap-3 px-4 py-3 bg-gold-400/10 text-gold-400 rounded-xl font-bold text-sm border border-gold-400/20">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                        Dashboard
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 text-navy-300 hover:bg-navy-900 hover:text-white rounded-xl font-medium text-sm transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        Patients
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 text-navy-300 hover:bg-navy-900 hover:text-white rounded-xl font-medium text-sm transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                        HEP Builder
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 text-navy-300 hover:bg-navy-900 hover:text-white rounded-xl font-medium text-sm transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2m-16 0H3" /></svg>
                        B2B Partners
                    </a>
                </nav>
                <div className="p-6 border-t border-navy-800/50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-navy-800 flex items-center justify-center text-gold-400 font-bold font-serif">PS</div>
                        <div>
                            <p className="text-white text-xs font-bold">Dr. Purab</p>
                            <p className="text-navy-400 text-[10px]">Super Admin</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* ─── 2. MAIN CONTENT AREA ─── */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden bg-navy-50/50">

                {/* TOP HEADER */}
                <header className="h-20 bg-white border-b border-navy-100 flex items-center justify-between px-8 shrink-0 shadow-sm">
                    <div>
                        <h1 className="text-2xl font-extrabold font-serif text-navy-900">NPRC Global Dashboard</h1>
                        <p className="text-navy-400 text-xs mt-0.5">Clinical Management System</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setModalOpen(true)}
                            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-xs tracking-wider uppercase rounded-xl shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 transition-all"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
                            Add Patient
                        </button>
                    </div>
                </header>

                {/* SCROLLABLE DASHBOARD CONTENT */}
                <div className="flex-1 overflow-y-auto p-8 space-y-8">

                    {/* TOP SECTION: Turf Arena Metrics */}
                    <section>
                        <TurfArenaMetrics />
                    </section>

                    {/* GRID SECTION: 8 Cols (Table) + 4 Cols (Widgets) */}
                    <div className="grid lg:grid-cols-12 gap-8 items-start">

                        {/* Left: Patient List Table (8 Cols) */}
                        <div className="lg:col-span-8 bg-white rounded-3xl border border-navy-100 shadow-xl overflow-hidden flex flex-col">
                            <div className="p-6 border-b border-navy-100 flex items-center justify-between">
                                <h3 className="text-navy-900 font-extrabold text-lg font-serif">Active Patients</h3>
                                <div className="flex gap-2 bg-navy-50 p-1 rounded-lg border border-navy-100">
                                    <button onClick={() => setActiveTab("all")} className={`flex items-center gap-1.5 px-4 py-1.5 rounded-md text-xs font-bold transition-all ${activeTab === "all" ? "bg-white text-navy-900 shadow-sm" : "text-navy-500 hover:text-navy-700"}`}>
                                        <svg className={`w-3.5 h-3.5 ${activeTab === "all" ? "text-navy-900" : "text-navy-400"}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                                        </svg>
                                        All
                                    </button>
                                    <button onClick={() => setActiveTab("turf_arena")} className={`flex items-center gap-1.5 px-4 py-1.5 rounded-md text-xs font-bold transition-all ${activeTab === "turf_arena" ? "bg-white text-navy-900 shadow-sm" : "text-navy-500 hover:text-navy-700"}`}>
                                        <svg className={`w-3.5 h-3.5 ${activeTab === "turf_arena" ? "text-gold-500" : "text-navy-400"}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                            <circle cx="12" cy="12" r="10" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 22v-4m0-16v4M2 12h4m16 0h-4m-3.172-4.828l-2.828 2.828m-4-2.828l2.828 2.828m0 4l-2.828 2.828m4-2.828l2.828 2.828" />
                                        </svg>
                                        Turf Arena
                                    </button>
                                </div>
                            </div>

                            <div className="overflow-x-auto min-h-[300px]">
                                {loading ? (
                                    <div className="flex flex-col items-center justify-center h-[300px] text-navy-400">
                                        <svg className="animate-spin w-8 h-8 mb-4 text-gold-500" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        <span className="text-sm font-bold tracking-wider uppercase">Loading database...</span>
                                    </div>
                                ) : patients.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center h-[300px] text-navy-400">
                                        <svg className="w-12 h-12 mb-4 text-navy-200" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                                        </svg>
                                        <span className="text-sm font-medium">कोई मरीज रिकॉर्ड नहीं मिला।</span>
                                    </div>
                                ) : (
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="bg-navy-50/50 text-navy-500 text-[10px] font-bold uppercase tracking-wider">
                                                <th className="px-6 py-4">Name</th>
                                                <th className="px-6 py-4">Mobile Number</th>
                                                <th className="px-6 py-4">Affiliation</th>
                                                <th className="px-6 py-4">Registered On</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-navy-50 text-sm text-navy-700">
                                            {patients.map((patient) => (
                                                <tr key={patient.id} className="hover:bg-navy-50/50 transition-colors cursor-pointer">
                                                    <td className="px-6 py-4 font-bold text-navy-900">{patient.name}</td>
                                                    <td className="px-6 py-4 font-mono text-xs">{patient.mobile}</td>
                                                    <td className="px-6 py-4">
                                                        {patient.b2bPartner === "turf_arena" ? (
                                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gold-50 text-gold-700 border border-gold-200 text-[10px] font-extrabold rounded-md uppercase">
                                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                                                    <circle cx="12" cy="12" r="10" />
                                                                </svg>
                                                                Turf Arena
                                                            </span>
                                                        ) : (
                                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-navy-50 text-navy-600 border border-navy-200 text-[10px] font-bold rounded-md uppercase">
                                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                                </svg>
                                                                General
                                                            </span>
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-4 text-xs text-navy-400">
                                                        {new Date(patient.createdAt).toLocaleDateString("en-IN")}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                        </div>

                        {/* Right: Widgets (4 Cols) */}
                        <div className="lg:col-span-4 space-y-8">
                            <AdminWhatsAppAlerts />
                            <AdminTeleRehabPanel />
                        </div>

                    </div>
                </div>
            </main>

            {/* ─── 3. MODALS ─── */}
            <AddPatientModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                onPatientAdded={() => fetchPatients()}
            />
        </div>
    );
}