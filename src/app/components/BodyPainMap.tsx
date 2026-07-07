"use client";

import { useState, type ReactNode } from "react";
import { IconHeadProfile, IconShoulder, IconSpine, IconHand, IconLumbar, IconPelvis, IconKnee, IconFoot } from "./icons";

const bodyZones: { id: string; label: string; conditions: string[]; treatments: string[]; icon: ReactNode; color: string; lightColor: string; position: { top: string; left: string; width: string; height: string }; dotPos: { top: string; left: string } }[] = [
  {
    id: "head",
    label: "Head & Neck",
    conditions: ["Cervical Spondylosis", "Tension Headache", "Whiplash Injury", "TMJ Disorders"],
    treatments: ["Manual Therapy", "Postural Correction", "Dry Needling", "Cervical Traction"],
    icon: <IconHeadProfile size={24} />,
    color: "from-purple-500 to-indigo-600",
    lightColor: "bg-purple-50 text-purple-700",
    position: { top: "2%", left: "43%", width: "14%", height: "12%" },
    dotPos: { top: "8%", left: "50%" },
  },
  {
    id: "shoulder",
    label: "Shoulder",
    conditions: ["Frozen Shoulder", "Rotator Cuff Tear", "Impingement Syndrome", "Shoulder Dislocation"],
    treatments: ["MFR Protocols", "Progressive Mobilization", "Strengthening", "Ultrasound Therapy"],
    icon: <IconShoulder size={24} />,
    color: "from-blue-500 to-cyan-600",
    lightColor: "bg-blue-50 text-blue-700",
    position: { top: "16%", left: "28%", width: "44%", height: "8%" },
    dotPos: { top: "19%", left: "33%" },
  },
  {
    id: "upperback",
    label: "Upper Back & Spine",
    conditions: ["Thoracic Pain", "Kyphosis", "Disc Herniation", "Spinal Cord Injury"],
    treatments: ["Spinal Mobilization", "Core Strengthening", "Neuro-Rehab", "Taping Techniques"],
    icon: <IconSpine size={24} />,
    color: "from-teal-500 to-emerald-600",
    lightColor: "bg-teal-50 text-teal-700",
    position: { top: "24%", left: "38%", width: "24%", height: "14%" },
    dotPos: { top: "30%", left: "50%" },
  },
  {
    id: "elbow",
    label: "Elbow & Arm",
    conditions: ["Tennis Elbow", "Golfer's Elbow", "Nerve Entrapment", "Post-Fracture Rehab"],
    treatments: ["MET Techniques", "Eccentric Training", "Brace Fitting", "Shockwave Therapy"],
    icon: <IconHand size={24} />,
    color: "from-amber-500 to-orange-600",
    lightColor: "bg-amber-50 text-amber-700",
    position: { top: "30%", left: "18%", width: "14%", height: "14%" },
    dotPos: { top: "37%", left: "25%" },
  },
  {
    id: "lowerback",
    label: "Lower Back",
    conditions: ["Sciatica", "Lumbar Spondylosis", "Disc Bulge", "Chronic Back Pain"],
    treatments: ["McKenzie Method", "Core Stabilization", "Decompression", "TENS Therapy"],
    icon: <IconLumbar size={24} />,
    color: "from-red-500 to-rose-600",
    lightColor: "bg-red-50 text-red-700",
    position: { top: "38%", left: "38%", width: "24%", height: "10%" },
    dotPos: { top: "43%", left: "50%" },
  },
  {
    id: "hip",
    label: "Hip & Pelvis",
    conditions: ["Hip Arthritis", "Bursitis", "Post Hip Replacement", "Pelvic Floor Dysfunction"],
    treatments: ["Joint Mobilization", "Gait Training", "Hydrotherapy", "Strengthening Protocol"],
    icon: <IconPelvis size={24} />,
    color: "from-pink-500 to-rose-600",
    lightColor: "bg-pink-50 text-pink-700",
    position: { top: "48%", left: "32%", width: "36%", height: "10%" },
    dotPos: { top: "52%", left: "50%" },
  },
  {
    id: "knee",
    label: "Knee",
    conditions: ["ACL / PCL Injury", "Meniscus Tear", "Post Knee Replacement", "Runner's Knee"],
    treatments: ["Sports Rehab", "Cryotherapy", "Functional Training", "Proprioception Drills"],
    icon: <IconKnee size={24} />,
    color: "from-sky-500 to-blue-600",
    lightColor: "bg-sky-50 text-sky-700",
    position: { top: "64%", left: "34%", width: "32%", height: "10%" },
    dotPos: { top: "68%", left: "42%" },
  },
  {
    id: "ankle",
    label: "Ankle & Foot",
    conditions: ["Ankle Sprain", "Plantar Fasciitis", "Achilles Tendinitis", "Flat Foot Rehab"],
    treatments: ["Balance Training", "Taping", "Orthotics Guidance", "Progressive Loading"],
    icon: <IconFoot size={24} />,
    color: "from-emerald-500 to-green-600",
    lightColor: "bg-emerald-50 text-emerald-700",
    position: { top: "82%", left: "34%", width: "32%", height: "12%" },
    dotPos: { top: "88%", left: "42%" },
  },
];

export default function BodyPainMap() {
  const [activeZone, setActiveZone] = useState<string | null>(null);
  const selectedZone = bodyZones.find((z) => z.id === activeZone);

  return (
    <section id="painmap" className="py-20 lg:py-28 bg-navy-900 relative overflow-hidden noise-overlay">
      {/* Bg */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold-400/[0.03] rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-400/[0.08] border border-gold-400/20 text-gold-400 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5">
            <span className="w-1.5 h-1.5 bg-gold-400 rounded-full" />
            Interactive Pain Map
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-serif text-white mb-5 leading-tight">
            Where Does It <span className="text-gold-gradient">Hurt?</span>
          </h2>
          <p className="text-navy-300/80 text-base sm:text-lg leading-relaxed">
            Tap on any body region to discover targeted treatments and expert protocols designed for your specific condition.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Body SVG */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-[280px] sm:w-[320px] mx-auto">
              {/* SVG Body Outline */}
              <svg viewBox="0 0 200 500" className="w-full h-auto drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Body silhouette */}
                <path
                  d="M100 20 C115 20 125 35 125 50 C125 60 120 68 115 72 L120 75 C135 78 150 90 155 110 L165 160 C168 175 160 180 155 178 L145 170 L140 195 L145 260 L150 320 C152 340 148 355 145 370 L140 400 C138 420 130 440 125 455 L122 465 C120 475 115 480 108 480 C100 480 98 475 98 465 L100 400 L100 370 L98 320 L95 260 L95 195 L90 170 L80 178 C75 180 67 175 70 160 L80 110 C85 90 100 78 115 75 L100 20Z M85 75 C70 78 55 90 50 110 L40 160 C37 175 45 180 50 178 L60 170 L65 195 L60 260 L55 320 C53 340 57 355 60 370 L65 400 C67 420 75 440 80 455 L83 465 C85 475 90 480 97 480 C100 480 102 475 102 465"
                  fill="url(#bodyGradient)"
                  stroke="rgba(231,191,63,0.25)"
                  strokeWidth="1"
                />
                <defs>
                  <linearGradient id="bodyGradient" x1="100" y1="0" x2="100" y2="500">
                    <stop offset="0%" stopColor="rgba(231,191,63,0.08)" />
                    <stop offset="50%" stopColor="rgba(231,191,63,0.04)" />
                    <stop offset="100%" stopColor="rgba(17,28,54,0.3)" />
                  </linearGradient>
                </defs>

                {/* Head circle */}
                <circle cx="100" cy="35" r="22" fill="rgba(231,191,63,0.06)" stroke="rgba(231,191,63,0.2)" strokeWidth="1" />
                {/* Torso outline */}
                <path d="M72 72 L128 72 L140 195 L60 195 Z" fill="rgba(231,191,63,0.04)" stroke="rgba(231,191,63,0.15)" strokeWidth="0.5" />
                {/* Pelvis */}
                <ellipse cx="100" cy="240" rx="38" ry="18" fill="rgba(231,191,63,0.04)" stroke="rgba(231,191,63,0.12)" strokeWidth="0.5" />
              </svg>

              {/* Interactive hot-spots */}
              {bodyZones.map((zone) => (
                <button
                  key={zone.id}
                  onClick={() => setActiveZone(activeZone === zone.id ? null : zone.id)}
                  className="absolute group"
                  style={{
                    top: zone.dotPos.top,
                    left: zone.dotPos.left,
                    transform: "translate(-50%, -50%)",
                  }}
                  aria-label={`Select ${zone.label}`}
                >
                  <span className={`block w-5 h-5 rounded-full border-2 transition-all duration-300 ${
                    activeZone === zone.id
                      ? "bg-gold-400 border-gold-300 scale-125 shadow-lg shadow-gold-400/40"
                      : "bg-gold-400/30 border-gold-400/50 hover:bg-gold-400/60 hover:scale-110"
                  }`} />
                  {activeZone === zone.id && (
                    <span className="absolute inset-0 rounded-full bg-gold-400/30 animate-ping" />
                  )}
                  {/* Tooltip */}
                  <span className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-navy-800 border border-navy-600/50 rounded-lg text-[10px] font-bold text-gold-300 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
                    {zone.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Info panel */}
          <div className="lg:col-span-7">
            {selectedZone ? (
              <div className="fade-in-up">
                {/* Zone header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${selectedZone.color} flex items-center justify-center text-white shadow-lg`}>
                    {selectedZone.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold font-serif text-white">{selectedZone.label}</h3>
                    <p className="text-navy-300/70 text-sm mt-0.5">Click any dot on the body to explore</p>
                  </div>
                </div>

                {/* Two columns: Conditions + Treatments */}
                <div className="grid sm:grid-cols-2 gap-5 mb-8">
                  {/* Conditions */}
                  <div className="bg-navy-800/60 border border-navy-700/40 rounded-2xl p-5">
                    <h4 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                      <svg className="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      Conditions We Treat
                    </h4>
                    <div className="space-y-2.5">
                      {selectedZone.conditions.map((c) => (
                        <div key={c} className="flex items-center gap-2.5 text-[13px] text-navy-200/90">
                          <span className="w-1.5 h-1.5 bg-red-400/70 rounded-full shrink-0" />
                          {c}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Treatments */}
                  <div className="bg-navy-800/60 border border-navy-700/40 rounded-2xl p-5">
                    <h4 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                      <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Treatment Protocols
                    </h4>
                    <div className="space-y-2.5">
                      {selectedZone.treatments.map((t) => (
                        <div key={t} className="flex items-center gap-2.5 text-[13px] text-navy-200/90">
                          <span className="w-1.5 h-1.5 bg-emerald-400/70 rounded-full shrink-0" />
                          {t}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <a
                  href="#hero-form"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-sm rounded-xl hover:from-gold-400 hover:to-gold-300 transition-all shadow-xl shadow-gold-500/20 group"
                >
                  Get Treatment for {selectedZone.label}
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </div>
            ) : (
              /* Default state: zone grid */
              <div>
                <h3 className="text-xl font-extrabold font-serif text-white mb-2">Select a Body Region</h3>
                <p className="text-navy-300/60 text-sm mb-6">Tap a dot on the body or choose from below to see conditions &amp; treatments.</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {bodyZones.map((z) => (
                    <button
                      key={z.id}
                      onClick={() => setActiveZone(z.id)}
                      className="group flex flex-col items-center gap-2 p-4 rounded-xl border border-navy-700/40 bg-navy-800/30 hover:bg-navy-800/70 hover:border-gold-400/30 transition-all text-center"
                    >
                      <span className="text-gold-400 group-hover:scale-110 transition-transform">{z.icon}</span>
                      <span className="text-white text-xs font-bold">{z.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
