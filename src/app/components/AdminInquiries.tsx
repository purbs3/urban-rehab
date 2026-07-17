"use client";
import { useState } from "react";

export default function AdminInquiries() {
    const [inquiries] = useState([
        { id: 1, company: "FitZone Studio", name: "Amit Patel", phone: "9898989898", type: "Gym Partnership", date: "2026-07-16", status: "New" },
        { id: 2, company: "St. Xavier's School", name: "Father Thomas", phone: "7676767676", type: "Sports Camp", date: "2026-07-15", status: "Contacted" },
    ]);

    return (
        <div className="bg-white rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
            <div className="p-6 border-b border-navy-50 flex justify-between items-center">
                <h3 className="text-navy-900 font-extrabold text-lg font-serif">Partnership Inquiries (Leads)</h3>
                <span className="bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full">2 New</span>
            </div>

            <div className="divide-y divide-navy-50">
                {inquiries.map(inq => (
                    <div key={inq.id} className="p-6 hover:bg-navy-50/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex gap-4 items-start">
                            <div className="w-10 h-10 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                            </div>
                            <div>
                                <h4 className="font-extrabold text-navy-900 text-sm">{inq.company} <span className="font-normal text-navy-400">({inq.name})</span></h4>
                                <div className="flex items-center gap-3 mt-1">
                                    <span className="text-[11px] font-bold text-navy-500 uppercase tracking-wider">{inq.type}</span>
                                    <span className="text-navy-300 text-[10px]">•</span>
                                    <span className="text-xs text-navy-400">{new Date(inq.date).toLocaleDateString()}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="p-2.5 bg-green-50 text-green-600 rounded-xl hover:bg-green-100 transition-colors border border-green-100" title="WhatsApp">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                            </button>
                            <button className="p-2.5 bg-navy-50 text-navy-600 rounded-xl hover:bg-navy-100 transition-colors border border-navy-100" title="Call">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            </button>
                            <button className="px-4 py-2 bg-navy-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-gold-500 hover:text-navy-900 transition-colors shadow-md">
                                Update
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}