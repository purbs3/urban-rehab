"use client";
import { useState } from "react";

export default function AdminPatientDatabase() {
    const [searchTerm, setSearchTerm] = useState("");

    // डमी डेटा
    const patients = [
        { id: 1, name: "Rahul Kumar", mobile: "9876543210", partner: "General", date: "12 Jul 2026", status: "Active" },
        { id: 2, name: "Amit Singh (Athlete)", mobile: "8765432109", partner: "Turf Arena", date: "14 Jul 2026", status: "Recovered" },
    ];

    return (
        <div className="bg-white rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
            <div className="p-6 border-b border-navy-50 flex flex-col sm:flex-row justify-between gap-4">
                <h3 className="text-navy-900 font-extrabold text-xl font-serif">Patient Database</h3>
                <div className="relative">
                    <svg className="w-4 h-4 absolute left-3 top-3 text-navy-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    <input
                        type="text" placeholder="Search by name or mobile..."
                        className="pl-9 pr-4 py-2 bg-navy-50 border border-navy-100 rounded-xl text-sm w-full sm:w-64 focus:border-gold-500 focus:outline-none"
                        value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>
            <div className="overflow-x-auto min-h-[400px]">
                <table className="w-full text-left">
                    <thead className="bg-navy-50/50 text-navy-400 text-[10px] font-extrabold uppercase tracking-widest">
                        <tr>
                            <th className="px-6 py-4">Patient Name</th>
                            <th className="px-6 py-4">Mobile Number</th>
                            <th className="px-6 py-4">Affiliation</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-navy-50 text-sm">
                        {patients.map(p => (
                            <tr key={p.id} className="hover:bg-navy-50/30 transition-colors">
                                <td className="px-6 py-4 font-bold text-navy-900">{p.name}</td>
                                <td className="px-6 py-4 font-mono text-navy-600 text-xs">{p.mobile}</td>
                                <td className="px-6 py-4"><span className="text-xs font-bold text-navy-500">{p.partner}</span></td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${p.status === 'Active' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'}`}>{p.status}</span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-gold-600 hover:text-gold-700 font-bold text-xs underline">View Profile</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}