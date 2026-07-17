"use client";

import { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";

// 🟢 Common Modals & Header Components
import AddPatientModal from "../components/AddPatientModal";
import TurfArenaMetrics from "../components/TurfArenaMetrics";
import AdminWhatsAppAlerts from "../components/AdminWhatsAppAlerts";
import AdminTeleRehabPanel from "../components/AdminTeleRehabPanel";

// 🚀 15 Dynamic Page Component Mapping (Lazy Loading for Maximum Speed)
const PAGE_COMPONENTS: Record<string, any> = {
    appointments: dynamic(() => import("../components/AdminAppointments"), { loading: () => <PageLoader /> }),
    patients: dynamic(() => import("../components/AdminPatientDatabase"), { loading: () => <PageLoader /> }),
    hep_builder: dynamic(() => import("../components/AdminHEPBuilder"), { loading: () => <PageLoader /> }),
    exercise_library: dynamic(() => import("../components/AdminExerciseLibrary"), { loading: () => <PageLoader /> }),
    pain_logs: dynamic(() => import("../components/AdminProgressLogs"), { loading: () => <PageLoader /> }),
    b2b_partners: dynamic(() => import("../components/AdminB2BPartners"), { loading: () => <PageLoader /> }),
    event_registrations: dynamic(() => import("../components/AdminEventRegistrations"), { loading: () => <PageLoader /> }),
    inquiries: dynamic(() => import("../components/AdminInquiries"), { loading: () => <PageLoader /> }),
    store: dynamic(() => import("../components/AdminStore"), { loading: () => <PageLoader /> }),
    subscriptions: dynamic(() => import("../components/AdminSubscriptions"), { loading: () => <PageLoader /> }),
    payments: dynamic(() => import("../components/AdminPayments"), { loading: () => <PageLoader /> }),
    alerts: dynamic(() => import("../components/AdminWhatsAppAlerts"), { loading: () => <PageLoader /> }),
    staff: dynamic(() => import("../components/AdminStaffRoles"), { loading: () => <PageLoader /> }),
    settings: dynamic(() => import("../components/AdminSystemSettings"), { loading: () => <PageLoader /> }),
};

// 🟢 Reusable Loader Component
function PageLoader() {
    return (
        <div className="flex flex-col items-center justify-center h-[50vh] text-navy-400">
            <svg className="animate-spin w-8 h-8 mb-4 text-gold-500" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-80" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-xs font-extrabold tracking-widest uppercase">Loading Section...</span>
        </div>
    );
}

type Patient = {
    id: number;
    name: string;
    mobile: string;
    role: string;
    b2bPartner: string | null;
    createdAt: string;
};

// 🟢 Sidebar Master Structure
const SIDEBAR_MENU = [
    {
        title: "Main Overview",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>,
        items: [
            { name: "Dashboard", id: "dashboard" },
            { name: "Appointments (Tele)", id: "appointments" }
        ]
    },
    {
        title: "Clinical Management",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>,
        items: [
            { name: "Patients Database", id: "patients" },
            { name: "HEP Builder", id: "hep_builder" },
            { name: "Exercise Library", id: "exercise_library" },
            { name: "Pain & Progress Logs", id: "pain_logs" }
        ]
    },
    {
        title: "Corporate & Sports",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
        items: [
            { name: "B2B Partners", id: "b2b_partners" },
            { name: "Event Registrations", id: "event_registrations" },
            { name: "New Inquiries", id: "inquiries" }
        ]
    },
    {
        title: "Revenue & Sales",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
        items: [
            { name: "Urban Store (Products)", id: "store" },
            { name: "Subscriptions (Care+)", id: "subscriptions" },
            { name: "Payments & Invoices", id: "payments" }
        ]
    },
    {
        title: "System & AI",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
        items: [
            { name: "WhatsApp & AI Alerts", id: "alerts" },
            { name: "Staff & Roles", id: "staff" },
            { name: "System Settings", id: "settings" }
        ]
    }
];

export default function AdminDashboard() {
    const [patients, setPatients] = useState<Patient[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("all");
    const [modalOpen, setModalOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [expandedSection, setExpandedSection] = useState<string>("Main Overview");
    const [activePage, setActivePage] = useState<string>("dashboard");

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
        if (activePage === "dashboard") {
            fetchPatients();
        }
    }, [fetchPatients, activePage]);

    const handleMenuClick = (pageId: string) => {
        setActivePage(pageId);
        if (window.innerWidth < 1024) setIsSidebarOpen(false);
    };

    // 🟢 Dynamic Page Content Switcher
    const renderActivePageContent = () => {
        if (activePage === "dashboard") {
            return (
                <>
                    <section>
                        <TurfArenaMetrics />
                    </section>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mt-6 lg:mt-8">
                        <div className="col-span-1 lg:col-span-8 bg-white rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col">
                            <div className="p-5 lg:p-6 border-b border-navy-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <h3 className="text-navy-900 font-extrabold text-lg font-serif">Active Patients</h3>
                                <div className="flex p-1 bg-navy-50 border border-navy-100 rounded-xl self-start sm:self-auto">
                                    <button onClick={() => setActiveTab("all")} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${activeTab === "all" ? "bg-white text-navy-900 shadow-sm border border-navy-100/50" : "text-navy-500 hover:text-navy-700"}`}>
                                        <svg className={`w-3.5 h-3.5 ${activeTab === "all" ? "text-navy-900" : "text-navy-400"}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
                                        All List
                                    </button>
                                    <button onClick={() => setActiveTab("turf_arena")} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${activeTab === "turf_arena" ? "bg-white text-navy-900 shadow-sm border border-navy-100/50" : "text-navy-500 hover:text-navy-700"}`}>
                                        <svg className={`w-3.5 h-3.5 ${activeTab === "turf_arena" ? "text-gold-500" : "text-navy-400"}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 22v-4m0-16v4M2 12h4m16 0h-4m-3.172-4.828l-2.828 2.828m-4-2.828l2.828 2.828m0 4l-2.828 2.828m4-2.828l2.828 2.828" /></svg>
                                        Turf Arena
                                    </button>
                                </div>
                            </div>
                            <div className="overflow-x-auto min-h-[320px]">
                                {loading ? (
                                    <div className="flex flex-col items-center justify-center h-[320px] text-navy-400">
                                        <svg className="animate-spin w-8 h-8 mb-4 text-gold-500" fill="none" viewBox="0 0 24 24"><circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-80" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                        <span className="text-[11px] font-extrabold tracking-widest uppercase">Fetching Records...</span>
                                    </div>
                                ) : patients.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center h-[320px] text-navy-400">
                                        <div className="w-16 h-16 mb-4 bg-navy-50 rounded-2xl flex items-center justify-center border border-navy-100">
                                            <svg className="w-8 h-8 text-navy-300" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
                                        </div>
                                        <span className="text-sm font-bold text-navy-500">No patient records found.</span>
                                    </div>
                                ) : (
                                    <div className="min-w-[600px]">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="bg-navy-50/30 text-navy-400 text-[10px] font-extrabold uppercase tracking-widest border-b border-navy-50">
                                                    <th className="px-6 py-4">Patient Name</th>
                                                    <th className="px-6 py-4">Mobile Number</th>
                                                    <th className="px-6 py-4">Affiliation</th>
                                                    <th className="px-6 py-4">Date Added</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-navy-50/50 text-sm text-navy-700">
                                                {patients.map((patient) => (
                                                    <tr key={patient.id} className="hover:bg-navy-50/40 transition-colors cursor-pointer group">
                                                        <td className="px-6 py-4"><div className="font-extrabold text-navy-900 group-hover:text-gold-600 transition-colors">{patient.name}</div></td>
                                                        <td className="px-6 py-4 font-mono text-xs font-semibold text-navy-600">{patient.mobile}</td>
                                                        <td className="px-6 py-4">
                                                            {patient.b2bPartner === "turf_arena" ? (
                                                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gold-50 text-gold-700 border border-gold-200/60 text-[10px] font-extrabold rounded-lg uppercase tracking-wider"><svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></svg>Turf Arena</span>
                                                            ) : (
                                                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-navy-50 text-navy-600 border border-navy-200/60 text-[10px] font-extrabold rounded-lg uppercase tracking-wider"><svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>General</span>
                                                            )}
                                                        </td>
                                                        <td className="px-6 py-4 text-xs font-medium text-navy-400">
                                                            {new Date(patient.createdAt).toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' })}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="col-span-1 lg:col-span-4 space-y-6 lg:space-y-8">
                            <AdminWhatsAppAlerts />
                            <AdminTeleRehabPanel />
                        </div>
                    </div>
                </>
            );
        }

        // 🟢 15 Dynamic Components Auto-Renderer
        const DynamicComponent = PAGE_COMPONENTS[activePage];
        if (DynamicComponent) {
            return <DynamicComponent />;
        }

        return (
            <div className="flex flex-col items-center justify-center h-[60vh] bg-white rounded-3xl border border-navy-100 border-dashed">
                <h2 className="text-xl font-extrabold text-navy-900 font-serif">Section Not Found</h2>
                <button onClick={() => handleMenuClick("dashboard")} className="mt-4 px-6 py-2.5 bg-navy-900 text-white font-bold text-xs uppercase tracking-widest rounded-xl">
                    Return to Dashboard
                </button>
            </div>
        );
    };

    return (
        <div className="flex h-screen bg-navy-50 overflow-hidden font-sans">
            {isSidebarOpen && (
                <div className="fixed inset-0 bg-navy-900/60 backdrop-blur-sm z-40 lg:hidden transition-opacity" onClick={() => setIsSidebarOpen(false)} />
            )}

            <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-navy-950 border-r border-navy-800 flex flex-col transform transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${isSidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"}`}>
                <div className="h-20 flex items-center justify-between px-6 border-b border-navy-800/50 shrink-0">
                    <div className="flex items-center">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mr-3 shadow-lg shadow-gold-500/20">
                            <span className="text-navy-900 font-extrabold text-lg font-serif">U</span>
                        </div>
                        <span className="text-white font-extrabold tracking-widest font-serif text-xl">URBAN<span className="text-gold-400">.</span></span>
                    </div>
                    <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-navy-400 hover:text-white p-2 rounded-lg bg-navy-900">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-4 overflow-y-auto custom-scrollbar">
                    {SIDEBAR_MENU.map((section) => {
                        const isExpanded = expandedSection === section.title;
                        const hasActiveChild = section.items.some(item => item.id === activePage);

                        return (
                            <div key={section.title} className="flex flex-col">
                                <button
                                    onClick={() => setExpandedSection(isExpanded ? "" : section.title)}
                                    className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${isExpanded || hasActiveChild ? "bg-navy-900 shadow-inner" : "hover:bg-navy-900/50"}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`${isExpanded || hasActiveChild ? "text-gold-400" : "text-navy-400 group-hover:text-gold-400"} transition-colors`}>
                                            {section.icon}
                                        </div>
                                        <span className={`text-sm font-bold tracking-wide ${isExpanded || hasActiveChild ? "text-white" : "text-navy-300 group-hover:text-white"} transition-colors`}>
                                            {section.title}
                                        </span>
                                    </div>
                                    <svg className={`w-4 h-4 text-navy-400 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                                </button>

                                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? "max-h-64 opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
                                    <div className="flex flex-col gap-1 ml-6 pl-4 border-l-2 border-navy-800 py-1">
                                        {section.items.map((item) => {
                                            const isActive = activePage === item.id;
                                            return (
                                                <button
                                                    key={item.id}
                                                    onClick={() => handleMenuClick(item.id)}
                                                    className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${isActive ? "bg-gold-400/10 text-gold-400" : "text-navy-400 hover:text-white hover:bg-navy-800"}`}
                                                >
                                                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-gold-400"></span>}
                                                    {item.name}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </nav>

                <div className="p-5 border-t border-navy-800/50 bg-navy-950/80 shrink-0">
                    <div className="flex items-center gap-3 bg-navy-900 p-3 rounded-xl border border-navy-800 hover:border-gold-400/30 transition-colors cursor-pointer group">
                        <div className="w-10 h-10 rounded-lg bg-navy-800 flex items-center justify-center text-gold-400 font-bold font-serif shadow-inner group-hover:bg-gold-400 group-hover:text-navy-900 transition-colors">PS</div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-white text-sm font-bold truncate">Dr. Purab Sinha</p>
                            <p className="text-navy-400 text-[10px] uppercase tracking-wider font-bold group-hover:text-gold-400/80 transition-colors">Super Admin</p>
                        </div>
                    </div>
                </div>
            </aside>

            <main className="flex-1 flex flex-col h-screen overflow-hidden bg-[#F4F6F9]">
                <header className="h-20 bg-white/80 backdrop-blur-md border-b border-navy-100 flex items-center justify-between px-4 lg:px-8 shrink-0 z-10 sticky top-0">
                    <div className="flex items-center gap-3">
                        <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2.5 bg-white border border-navy-100 rounded-xl text-navy-600 shadow-sm hover:bg-navy-50">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" /></svg>
                        </button>
                        <div>
                            <h1 className="text-xl lg:text-2xl font-extrabold font-serif text-navy-900">
                                {SIDEBAR_MENU.flatMap(s => s.items).find(i => i.id === activePage)?.name || "Dashboard"}
                            </h1>
                            <p className="hidden sm:block text-navy-400 text-xs mt-0.5 font-medium tracking-wide">NPRC Clinical Management System</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 px-4 lg:px-5 py-2.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-[11px] lg:text-xs tracking-wider uppercase rounded-xl shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 hover:-translate-y-0.5 transition-all duration-200">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
                            <span className="hidden sm:inline">Add Patient</span>
                            <span className="sm:hidden">Add</span>
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-4 lg:p-8 custom-scrollbar">
                    {renderActivePageContent()}
                </div>
            </main>

            <AddPatientModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onPatientAdded={() => fetchPatients()} />
        </div>
    );
}