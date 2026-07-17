"use client";
import { useState } from "react";

export default function AdminB2BPartners() {
    // डमी डेटा (इसे बाद में API से जोड़ेंगे)
    const [partners] = useState([
        { id: 1, name: "Urban Sports Turf", type: "Turf Arena", contact: "Ravi Sharma", phone: "+91 9876543210", activePatients: 45, contractEnd: "2026-12-31", status: "Active" },
        { id: 2, name: "Elite Fitness Gym", type: "Gymnasium", contact: "Vikram Singh", phone: "+91 9988776655", activePatients: 12, contractEnd: "2026-08-15", status: "Active" },
        { id: 3, name: "Tech Mahindra (Patna)", type: "Corporate", contact: "Neha Gupta", phone: "+91 9123456780", activePatients: 0, contractEnd: "2027-03-01", status: "Onboarding" },
    ]);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-extrabold text-navy-900 font-serif">B2B Partners Directory</h2>
                    <p className="text-navy-400 text-xs mt-1">Manage active MoUs and corporate relationships</p>
                </div>
                <button className="px-4 py-2 bg-navy-900 text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-gold-500 hover:text-navy-900 transition-colors flex items-center gap-2 shadow-lg">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg> Add Partner
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {partners.map(partner => (
                    <div key={partner.id} className="bg-white rounded-3xl p-6 border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(212,175,55,0.15)] transition-all group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 bg-navy-50 rounded-2xl flex items-center justify-center border border-navy-100 group-hover:border-gold-300 transition-colors">
                                {partner.type === "Turf Arena" ? (
                                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" /></svg>
                                ) : (
                                    <svg className="w-6 h-6 text-navy-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2m-16 0H3" /></svg>
                                )}
                            </div>
                            <span className={`px-2.5 py-1 text-[10px] font-extrabold uppercase rounded-lg border ${partner.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-orange-50 text-orange-700 border-orange-200'}`}>
                                {partner.status}
                            </span>
                        </div>
                        <h3 className="text-lg font-extrabold text-navy-900">{partner.name}</h3>
                        <p className="text-xs text-navy-400 font-bold uppercase tracking-wider mb-4">{partner.type}</p>

                        <div className="space-y-2 py-4 border-t border-navy-50">
                            <div className="flex justify-between text-sm">
                                <span className="text-navy-400">POC:</span>
                                <span className="font-bold text-navy-700">{partner.contact}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-navy-400">MoU Valid Till:</span>
                                <span className="font-bold text-navy-700">{new Date(partner.contractEnd).toLocaleDateString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-navy-400">Active Referrals:</span>
                                <span className="font-bold text-gold-600">{partner.activePatients} Patients</span>
                            </div>
                        </div>
                        <button className="w-full py-2.5 bg-navy-50 text-navy-700 text-xs font-extrabold uppercase rounded-xl hover:bg-navy-900 hover:text-white transition-colors mt-2">
                            View Dashboard
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}