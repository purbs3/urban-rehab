"use client";

import { useState } from "react";

// डमी क्लीनिक्स का डेटा
const clinics = [
    {
        id: 1,
        name: "Turf Arena Sports Rehab",
        district: "Patna",
        address: "Boring Road, Near A.N. College, Patna",
        phone: "+91 98765 43210",
        rating: 4.9,
        speciality: "Sports Injuries",
        verified: true,
    },
    {
        id: 2,
        name: "Apex Physio Care",
        district: "Gaya",
        address: "A.P. Colony, Gaya",
        phone: "+91 87654 32109",
        rating: 4.7,
        speciality: "Ortho & Neuro Rehab",
        verified: true,
    },
    {
        id: 3,
        name: "HealWell Rehab Center",
        district: "Muzaffarpur",
        address: "Mithanpura, Muzaffarpur",
        phone: "+91 76543 21098",
        rating: 4.8,
        speciality: "Post-Surgery Rehab",
        verified: true,
    },
    {
        id: 4,
        name: "Sanjeevani Physiotherapy",
        district: "Patna",
        address: "Kankarbagh, Patna",
        phone: "+91 65432 10987",
        rating: 4.6,
        speciality: "Geriatric Care",
        verified: true,
    },
];

const districts = ["All Bihar", "Patna", "Gaya", "Muzaffarpur", "Bhagalpur"];

export default function NetworkDirectory() {
    const [activeDistrict, setActiveDistrict] = useState("All Bihar");
    const [onboardModalOpen, setOnboardModalOpen] = useState(false);

    // फ़िल्टर लॉजिक
    const filteredClinics = activeDistrict === "All Bihar"
        ? clinics
        : clinics.filter(c => c.district === activeDistrict);

    return (
        <div className="min-h-screen bg-navy-50/50 pt-24 pb-20">

            {/* ─── HEADER SECTION ─── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
                <div className="bg-navy-950 rounded-3xl p-8 sm:p-12 shadow-2xl border border-navy-800 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
                    {/* Background Glow */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gold-400/10 rounded-full blur-3xl pointer-events-none"></div>

                    <div className="relative z-10 max-w-2xl text-center md:text-left">
                        <span className="inline-flex items-center gap-2 px-3 py-1 bg-gold-400/10 text-gold-400 text-[10px] font-extrabold tracking-widest uppercase rounded-full border border-gold-400/20 mb-4">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                            NPRC Certified Network
                        </span>
                        <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-white mb-4 leading-tight">
                            The Bihar <span className="text-gold-400">Rehab Network</span>
                        </h1>
                        <p className="text-navy-300 text-sm sm:text-base leading-relaxed">
                            Find verified top-tier physiotherapy clinics across Bihar. Standardized clinical protocols, powered by Urban Rehab.
                        </p>
                    </div>

                    <div className="relative z-10 shrink-0 w-full md:w-auto">
                        <button
                            onClick={() => setOnboardModalOpen(true)}
                            className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
                            Join as Partner Clinic
                        </button>
                    </div>
                </div>
            </div>

            {/* ─── FILTERS & GRID SECTION ─── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* District Filters */}
                <div className="flex items-center gap-3 mb-10 overflow-x-auto pb-2 scrollbar-hide">
                    {districts.map((district) => (
                        <button
                            key={district}
                            onClick={() => setActiveDistrict(district)}
                            className={`px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all shadow-sm ${activeDistrict === district
                                    ? "bg-navy-900 text-white border-transparent"
                                    : "bg-white text-navy-500 border border-navy-100 hover:bg-navy-50"
                                }`}
                        >
                            {district}
                        </button>
                    ))}
                </div>

                {/* Directory Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredClinics.map((clinic) => (
                        <div key={clinic.id} className="bg-white rounded-3xl p-6 border border-navy-100 shadow-xl hover:border-gold-400/50 transition-all group flex flex-col">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 bg-navy-50 text-navy-900 rounded-xl flex items-center justify-center group-hover:bg-gold-400 transition-colors">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2m-16 0H3" /></svg>
                                </div>
                                {clinic.verified && (
                                    <span className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-md text-[9px] font-extrabold uppercase tracking-wide border border-emerald-100">
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                        Verified
                                    </span>
                                )}
                            </div>

                            <h3 className="text-xl font-extrabold text-navy-900 font-serif mb-1 group-hover:text-gold-600 transition-colors">{clinic.name}</h3>
                            <p className="text-xs font-bold text-navy-400 uppercase tracking-wider mb-4">{clinic.speciality}</p>

                            <div className="space-y-2 mb-6 flex-1">
                                <p className="flex items-start gap-2 text-sm text-navy-600">
                                    <svg className="w-4 h-4 text-navy-300 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                    {clinic.address}
                                </p>
                                <p className="flex items-center gap-2 text-sm text-navy-600">
                                    <svg className="w-4 h-4 text-navy-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                    {clinic.phone}
                                </p>
                            </div>

                            <div className="pt-4 border-t border-navy-50 flex items-center justify-between">
                                <div className="flex items-center gap-1">
                                    <svg className="w-4 h-4 text-gold-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                    <span className="text-sm font-bold text-navy-900">{clinic.rating}</span>
                                </div>
                                <button className="px-4 py-2 bg-navy-50 text-navy-900 text-xs font-bold rounded-lg hover:bg-gold-400 transition-colors">
                                    Book Visit
                                </button>
                            </div>
                        </div>
                    ))}
                    {filteredClinics.length === 0 && (
                        <div className="col-span-full py-12 text-center text-navy-400 text-sm">
                            No partner clinics found in this district yet.
                        </div>
                    )}
                </div>
            </div>

            {/* ─── PARTNER ONBOARDING MODAL ─── */}
            {onboardModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" onClick={() => setOnboardModalOpen(false)} />

                    <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8 modal-in overflow-hidden">
                        <button onClick={() => setOnboardModalOpen(false)} className="absolute top-4 right-4 text-navy-400 hover:text-navy-900 bg-navy-50 w-8 h-8 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>

                        <div className="mb-6">
                            <h3 className="text-2xl font-extrabold font-serif text-navy-900">Join the Network</h3>
                            <p className="text-navy-500 text-xs mt-1">Submit your clinic details for NPRC verification.</p>
                        </div>

                        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Application Submitted to Admin!"); setOnboardModalOpen(false); }}>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-wider mb-1">Doctor's Name</label>
                                    <input type="text" required className="w-full px-4 py-3 bg-navy-50/50 border border-navy-100 rounded-xl text-sm focus:outline-none focus:border-gold-400" placeholder="Dr. First Last" />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-wider mb-1">Mobile Number</label>
                                    <input type="tel" required className="w-full px-4 py-3 bg-navy-50/50 border border-navy-100 rounded-xl text-sm focus:outline-none focus:border-gold-400" placeholder="+91" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-wider mb-1">Clinic Name</label>
                                <input type="text" required className="w-full px-4 py-3 bg-navy-50/50 border border-navy-100 rounded-xl text-sm focus:outline-none focus:border-gold-400" placeholder="e.g. City Physio Care" />
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-wider mb-1">District</label>
                                <select className="w-full px-4 py-3 bg-navy-50/50 border border-navy-100 rounded-xl text-sm focus:outline-none focus:border-gold-400">
                                    <option>Patna</option>
                                    <option>Gaya</option>
                                    <option>Muzaffarpur</option>
                                    <option>Bhagalpur</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className="pt-4 mt-2 border-t border-navy-50">
                                <button type="submit" className="w-full py-4 bg-navy-900 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg hover:bg-gold-400 hover:text-navy-900 transition-all flex items-center justify-center gap-2">
                                    Submit Application
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                </button>
                                <p className="text-center text-[9px] text-navy-400 mt-3">Our team will contact you within 24-48 hours for verification.</p>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}