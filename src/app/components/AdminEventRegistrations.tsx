"use client";
import { useState } from "react";

export default function AdminEventRegistrations() {
    const [athletes] = useState([
        { id: "TKD-001", name: "Aarav Verma", event: "Taekwondo Championship 2026", passType: "Recovery Pass", amount: "₹999", status: "Verified" },
        { id: "TKD-002", name: "Priya Singh", event: "Taekwondo Championship 2026", passType: "Medical Clearance", amount: "₹499", status: "Pending" },
        { id: "TRF-045", name: "Rohan Das", event: "Turf Sunday League", passType: "On-Field Taping", amount: "₹299", status: "Verified" },
    ]);

    return (
        <div className="bg-white rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col">
            <div className="p-6 border-b border-navy-50 flex justify-between items-center bg-gradient-to-r from-white to-navy-50/50">
                <div>
                    <h3 className="text-navy-900 font-extrabold text-lg font-serif">Event Registrations</h3>
                    <p className="text-navy-400 text-xs mt-1">Manage athlete screening and recovery passes</p>
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 bg-white border border-navy-200 text-navy-600 text-xs font-bold rounded-xl shadow-sm hover:bg-navy-50">Filter Event</button>
                    <button className="px-4 py-2 bg-gold-400 text-navy-900 text-xs font-extrabold uppercase rounded-xl shadow-md hover:bg-gold-500">Scan QR</button>
                </div>
            </div>

            <div className="overflow-x-auto min-h-[300px]">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-navy-50/50 text-navy-400 text-[10px] font-extrabold uppercase tracking-widest border-b border-navy-100">
                            <th className="px-6 py-4">Reg ID</th>
                            <th className="px-6 py-4">Athlete Name</th>
                            <th className="px-6 py-4">Event Name</th>
                            <th className="px-6 py-4">Pass Type</th>
                            <th className="px-6 py-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-navy-50 text-sm">
                        {athletes.map(athlete => (
                            <tr key={athlete.id} className="hover:bg-navy-50/40 transition-colors">
                                <td className="px-6 py-4 font-mono text-xs font-bold text-navy-400">{athlete.id}</td>
                                <td className="px-6 py-4 font-extrabold text-navy-900">{athlete.name}</td>
                                <td className="px-6 py-4 font-medium text-navy-600">{athlete.event}</td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 bg-navy-900 text-gold-400 text-[10px] font-bold rounded border border-navy-800 uppercase">
                                        {athlete.passType}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    {athlete.status === 'Verified' ? (
                                        <span className="text-green-600 font-extrabold text-xs flex items-center gap-1"><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg> Verified</span>
                                    ) : (
                                        <span className="text-orange-500 font-extrabold text-xs flex items-center gap-1"><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> Pending</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}