"use client";
import { useState, useEffect } from "react";

type AthleteStatus = {
    id: number;
    name: string;
    sport: string;
    injury: string;
    clearanceStatus: "Rehab Phase 1" | "Rehab Phase 2" | "Cleared for Training" | "Fully Cleared";
    nextReview: string;
};

export default function B2BPartnerDashboard() {
    const [athletes, setAthletes] = useState<AthleteStatus[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulated fetch for partner-specific athletes
        setTimeout(() => {
            setAthletes([
                { id: 1, name: "Rahul Kumar", sport: "Football", injury: "ACL Tear", clearanceStatus: "Rehab Phase 2", nextReview: "12 Aug 2026" },
                { id: 2, name: "Aman Singh", sport: "Cricket", injury: "Hamstring Strain", clearanceStatus: "Cleared for Training", nextReview: "05 Aug 2026" },
                { id: 3, name: "Vikash Patel", sport: "Football", injury: "Ankle Sprain", clearanceStatus: "Fully Cleared", nextReview: "Completed" },
            ]);
            setLoading(false);
        }, 1000);
    }, []);

    const getStatusStyle = (status: string) => {
        switch (status) {
            case "Fully Cleared": return "bg-emerald-50 text-emerald-700 border-emerald-200";
            case "Cleared for Training": return "bg-blue-50 text-blue-700 border-blue-200";
            case "Rehab Phase 2": return "bg-amber-50 text-amber-700 border-amber-200";
            default: return "bg-red-50 text-red-700 border-red-200";
        }
    };

    return (
        <div className="min-h-screen bg-navy-50/30 p-6 sm:p-10 pt-24">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-navy-900 rounded-xl flex items-center justify-center text-gold-400">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2m-16 0H3" /></svg>
                    </div>
                    <div>
                        <h1 className="text-2xl font-extrabold font-serif text-navy-900">Partner Dashboard</h1>
                        <p className="text-navy-400 text-sm">Return-to-Play & Clearance Overview</p>
                    </div>
                </div>

                <div className="bg-white rounded-3xl border border-navy-100 shadow-xl overflow-hidden">
                    {loading ? (
                        <div className="p-12 text-center text-sm text-navy-400">Loading athlete statuses...</div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-navy-900 text-white text-xs font-bold uppercase tracking-wider">
                                    <th className="px-6 py-4">Athlete Name</th>
                                    <th className="px-6 py-4">Injury Profile</th>
                                    <th className="px-6 py-4">Clearance Status</th>
                                    <th className="px-6 py-4">Next Review</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-navy-50 text-sm">
                                {athletes.map((athlete) => (
                                    <tr key={athlete.id} className="hover:bg-navy-50/50 transition-colors">
                                        <td className="px-6 py-4 font-bold text-navy-900 flex items-center gap-3">
                                            <svg className="w-4 h-4 text-navy-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                            {athlete.name}
                                        </td>
                                        <td className="px-6 py-4 text-navy-600">{athlete.injury}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 border text-[11px] font-extrabold rounded-md uppercase tracking-wide ${getStatusStyle(athlete.clearanceStatus)}`}>
                                                {athlete.clearanceStatus}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-navy-400 text-xs font-medium">{athlete.nextReview}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}