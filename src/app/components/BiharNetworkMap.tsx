"use client";
import { useState } from "react";
import { useLanguage } from "@/lib/i18n"; // i18n हुक इम्पोर्ट किया

type Clinic = {
    name: string;
    address: string;
    phone: string;
    leadPhysio: string;
};

const networkData: Record<string, Clinic[]> = {
    patna: [
        { name: "Urban Rehab Head Office", address: "Boring Road, Patna, Bihar", phone: "+91 98765 43210", leadPhysio: "Dr. Purab Sinha" },
        { name: " Urban Rehab Neuro-Care Unit", address: "Kankarbagh Rehab Hub, Patna", phone: "+91 98765 43211", leadPhysio: "Dr. Amit Kumar" }
    ],
    gaya: [
        { name: "Urban Rehab Partner Clinic - Gaya", address: "AP Colony, Near Circuit House, Gaya", phone: "+91 98765 43212", leadPhysio: "Dr. R. P. Sharma" }
    ],
    muzaffarpur: [
        { name: "Urban Rehab MSK Center", address: "Mithanpura, Muzaffarpur, Bihar", phone: "+91 98765 43213", leadPhysio: "Dr. S. N. Patel" }
    ]
};

export default function BiharNetworkMap() {
    const [selectedDistrict, setSelectedDistrict] = useState<string>("patna");
    const { t } = useLanguage(); // ट्रांसलेशन फंक्शन को इनिशियलाइज़ किया

    const activeClinics = networkData[selectedDistrict] || [];

    return (
        <section id="bihar-network" className="py-20 lg:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* ─── Header Section (Translated) ─── */}
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-navy-50 text-navy-600 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5 border border-navy-100">
                        {t("network.badge")}
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-serif text-navy-900 mb-4">
                        {t("network.title1")} <span className="text-gold-500">{t("network.title2")}</span>
                    </h2>
                    <p className="text-navy-400 text-sm sm:text-base">
                        {t("network.subtitle")}
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 items-center bg-navy-50/40 p-6 sm:p-10 rounded-3xl border border-navy-100 shadow-sm">

                    {/* ─── India Map SVG Section ─── */}
                    <div className="lg:col-span-6 flex justify-center">
                        <div className="relative w-full max-w-[450px] aspect-[4/5] bg-white border border-navy-200 rounded-3xl shadow-inner p-4 flex items-center justify-center overflow-hidden">

                            {/* Stylized Vector Map of India */}
                            <svg viewBox="0 0 400 450" className="w-full h-full text-navy-50 drop-shadow-md select-none">
                                <path
                                    d="M130,50 Q160,20 180,30 Q200,40 180,60 Q170,80 190,90 Q210,100 230,90 Q250,80 270,100 Q290,120 280,140 Q270,160 290,170 Q310,180 340,160 Q360,140 370,150 Q380,160 360,180 Q340,200 320,220 Q300,240 280,260 Q260,280 240,320 Q220,360 200,400 Q180,440 170,430 Q160,420 150,380 Q140,340 120,300 Q100,260 80,230 Q60,200 40,180 Q20,160 30,140 Q40,120 70,130 Q100,140 110,120 Q120,100 110,80 Q100,60 130,50 Z"
                                    fill="currentColor"
                                    stroke="#d8e2f0"
                                    strokeWidth="2"
                                />

                                {/* Bihar Region Highlight Overlay */}
                                <path
                                    d="M230,150 Q250,140 270,150 Q280,170 260,190 Q240,200 220,180 Q210,160 230,150 Z"
                                    fill="#f0f4fa"
                                    stroke="#b0c4e0"
                                    strokeWidth="1.5"
                                />

                                {/* Interactive Pins for Districts */}
                                {/* Muzaffarpur Pin */}
                                <g onClick={() => setSelectedDistrict("muzaffarpur")} className="cursor-pointer transition-all hover:scale-110 origin-center group" style={{ transformOrigin: "245px 160px" }}>
                                    <circle cx="245" cy="160" r={selectedDistrict === "muzaffarpur" ? "8" : "5"} fill={selectedDistrict === "muzaffarpur" ? "#c9a227" : "#5178b0"} className="transition-all" />
                                    {selectedDistrict === "muzaffarpur" && <circle cx="245" cy="160" r="14" fill="none" stroke="#c9a227" strokeWidth="1.5" className="animate-ping opacity-50" />}
                                    <text x="245" y="148" fill="#1e3050" className="text-[10px] font-extrabold" textAnchor="middle">Muzaffarpur</text>
                                </g>

                                {/* Patna Pin */}
                                <g onClick={() => setSelectedDistrict("patna")} className="cursor-pointer transition-all hover:scale-110 origin-center group" style={{ transformOrigin: "235px 175px" }}>
                                    <circle cx="235" cy="175" r={selectedDistrict === "patna" ? "9" : "6"} fill={selectedDistrict === "patna" ? "#c9a227" : "#111c36"} className="transition-all shadow-xl" />
                                    {selectedDistrict === "patna" && <circle cx="235" cy="175" r="16" fill="none" stroke="#c9a227" strokeWidth="2" className="animate-ping opacity-50" />}
                                    <text x="205" y="178" fill="#0a1128" className="text-[11px] font-black" textAnchor="end">Patna HQ</text>
                                </g>

                                {/* Gaya Pin */}
                                <g onClick={() => setSelectedDistrict("gaya")} className="cursor-pointer transition-all hover:scale-110 origin-center group" style={{ transformOrigin: "245px 190px" }}>
                                    <circle cx="245" cy="190" r={selectedDistrict === "gaya" ? "8" : "5"} fill={selectedDistrict === "gaya" ? "#c9a227" : "#5178b0"} className="transition-all" />
                                    {selectedDistrict === "gaya" && <circle cx="245" cy="190" r="14" fill="none" stroke="#c9a227" strokeWidth="1.5" className="animate-ping opacity-50" />}
                                    <text x="245" y="208" fill="#1e3050" className="text-[10px] font-extrabold" textAnchor="middle">Gaya</text>
                                </g>
                            </svg>

                            <div className="absolute bottom-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-navy-50 border border-navy-100 rounded-lg text-[10px] text-navy-600 font-bold shadow-sm">
                                <svg className="w-3.5 h-3.5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {t("network.mapHint")}
                            </div>
                        </div>
                    </div>

                    {/* ─── Local Center Overview Panel (Translated) ─── */}
                    <div className="lg:col-span-6 space-y-4">
                        <h3 className="text-2xl font-extrabold font-serif text-navy-900 capitalize border-b border-navy-200 pb-3 flex items-center gap-2">
                            <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2m-16 0H3" />
                            </svg>
                            {t("network.verifiedCenters")} <span className="text-gold-500">{selectedDistrict}</span>
                        </h3>

                        {activeClinics.length === 0 ? (
                            <div className="p-8 bg-white border border-navy-100 rounded-2xl text-center">
                                <svg className="w-10 h-10 text-navy-200 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                                <p className="text-navy-500 text-sm font-medium">{t("network.comingSoon")}</p>
                            </div>
                        ) : (
                            <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                                {activeClinics.map((c, i) => (
                                    <div key={i} className="bg-white p-6 rounded-2xl border border-navy-100 shadow-sm hover:shadow-md hover:border-gold-300 transition-all flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
                                        <div className="space-y-2">
                                            <h4 className="text-navy-900 font-extrabold text-base leading-snug">{c.name}</h4>

                                            <div className="flex items-start gap-2 text-navy-500 text-xs">
                                                <svg className="w-4 h-4 text-navy-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                                <span className="leading-relaxed">{c.address}</span>
                                            </div>

                                            <div className="flex items-center gap-2 text-navy-600 text-xs font-semibold bg-navy-50 px-3 py-1.5 rounded-lg inline-flex">
                                                <svg className="w-4 h-4 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                                {t("network.leadPhysio")} {c.leadPhysio}
                                            </div>
                                        </div>

                                        <a
                                            href={`tel:${c.phone}`}
                                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-navy-900 text-white font-bold text-xs tracking-wide uppercase rounded-xl hover:bg-gold-500 transition-colors shrink-0"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                            </svg>
                                            {t("network.callClinic")}
                                        </a>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}