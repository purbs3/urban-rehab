"use client";

import { useState } from "react";

export default function AdminSystemSettings() {
    const [onlineBooking, setOnlineBooking] = useState(true);
    const [aiTriage, setAiTriage] = useState(true);
    const [holidayMode, setHolidayMode] = useState(false);

    return (
        <div className="bg-white rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col max-w-4xl">
            <div className="p-5 lg:p-6 border-b border-navy-50">
                <h3 className="text-navy-900 font-extrabold text-lg font-serif">Platform Configurations</h3>
                <p className="text-navy-400 text-xs font-medium mt-1">Manage global settings for NPRC Global</p>
            </div>

            <div className="p-6 space-y-8">
                {/* Toggles Section */}
                <div>
                    <h4 className="text-xs font-extrabold text-navy-400 uppercase tracking-widest mb-4">Core Features</h4>
                    <div className="space-y-4">

                        <div className="flex items-center justify-between p-4 bg-navy-50/50 rounded-2xl border border-navy-100 hover:border-gold-400/30 transition-colors">
                            <div>
                                <h5 className="font-extrabold text-navy-900 text-sm">Accept Online Bookings</h5>
                                <p className="text-[11px] font-medium text-navy-500 mt-0.5">Allow patients to book appointments via website</p>
                            </div>
                            <button onClick={() => setOnlineBooking(!onlineBooking)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${onlineBooking ? 'bg-gold-500' : 'bg-navy-200'}`}>
                                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${onlineBooking ? 'translate-x-6' : 'translate-x-1'}`} />
                            </button>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-navy-50/50 rounded-2xl border border-navy-100 hover:border-gold-400/30 transition-colors">
                            <div>
                                <h5 className="font-extrabold text-navy-900 text-sm">Automated AI Triage</h5>
                                <p className="text-[11px] font-medium text-navy-500 mt-0.5">Let AI pre-screen patient symptoms via WhatsApp</p>
                            </div>
                            <button onClick={() => setAiTriage(!aiTriage)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${aiTriage ? 'bg-gold-500' : 'bg-navy-200'}`}>
                                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${aiTriage ? 'translate-x-6' : 'translate-x-1'}`} />
                            </button>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-red-50/30 rounded-2xl border border-red-100 hover:border-red-200 transition-colors">
                            <div>
                                <h5 className="font-extrabold text-red-700 text-sm">Holiday Mode</h5>
                                <p className="text-[11px] font-medium text-red-500/80 mt-0.5">Pause all bookings and send "Out of Office" auto-replies</p>
                            </div>
                            <button onClick={() => setHolidayMode(!holidayMode)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${holidayMode ? 'bg-red-500' : 'bg-navy-200'}`}>
                                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${holidayMode ? 'translate-x-6' : 'translate-x-1'}`} />
                            </button>
                        </div>

                    </div>
                </div>

                {/* Form Section */}
                <div>
                    <h4 className="text-xs font-extrabold text-navy-400 uppercase tracking-widest mb-4">Clinic Information</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[10px] font-extrabold text-navy-400 uppercase tracking-wider mb-1.5">Support Email</label>
                            <input type="email" defaultValue="support@nprcglobal.com" className="w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-sm font-bold focus:outline-none focus:border-gold-500 transition-colors" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-extrabold text-navy-400 uppercase tracking-wider mb-1.5">Helpline Number</label>
                            <input type="text" defaultValue="+91 800-123-4567" className="w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-sm font-bold focus:outline-none focus:border-gold-500 transition-colors" />
                        </div>
                    </div>
                </div>

                <div className="pt-4 flex justify-end">
                    <button className="px-8 py-3.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-xs uppercase tracking-widest rounded-xl shadow-lg hover:-translate-y-0.5 hover:shadow-gold-500/30 transition-all">
                        Save Configurations
                    </button>
                </div>
            </div>
        </div>
    );
}