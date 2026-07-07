"use client";

import { useState, type ReactNode } from "react";
import { IconBrain, IconSpine, IconLightning, IconClinic, IconShoulder, IconElder } from "./icons";

// मैंने मोडल में दिखाने के लिए 'treatments' का एक नया एरे (Array) जोड़ दिया है
const conditions: { icon: ReactNode; title: string; tags: string; description: string; color: string; hoverBorder: string; tagColor: string; treatments: string[] }[] = [
  {
    icon: <IconBrain size={22} />,
    title: "Neuro-Rehabilitation",
    tags: "Stroke · SCI · Parkinson's",
    description: "Evidence-based neuro-rehab protocols driving optimal neuroplasticity and functional recovery.",
    color: "from-purple-500/10 to-purple-50",
    hoverBorder: "hover:border-purple-300",
    tagColor: "text-purple-600 bg-purple-50",
    treatments: ["Gait & Balance Training", "Motor Function Recovery", "Task-Specific Practice", "ADL (Activities of Daily Living) Support"],
  },
  {
    icon: <IconSpine size={22} />,
    title: "MSK Rehab",
    tags: "Back Pain · Posture · Joint Stiffness",
    description: "Advanced manual therapy and therapeutic exercises for complete musculoskeletal recovery.",
    color: "from-blue-500/10 to-blue-50",
    hoverBorder: "hover:border-blue-300",
    tagColor: "text-blue-600 bg-blue-50",
    treatments: ["Spinal Mobilization", "Myofascial Release (MFR)", "Core Stabilization", "Postural Correction"],
  },
  {
    icon: <IconLightning size={22} />,
    title: "Sports Injury",
    tags: "ACL · Sprains · Athlete Screening",
    description: "Get back in the game with sports-specific rehabilitation and performance screening.",
    color: "from-orange-500/10 to-orange-50",
    hoverBorder: "hover:border-orange-300",
    tagColor: "text-orange-600 bg-orange-50",
    treatments: ["Cryotherapy & Taping", "Ligament Tear Recovery (ACL/PCL)", "Return-to-Play Screening", "Plyometric & Agility Training"],
  },
  {
    icon: <IconClinic size={22} />,
    title: "Post-Operative Care",
    tags: "Joint Replacement · Spine Surgery",
    description: "Structured post-surgical recovery plans to restore function and prevent complications.",
    color: "from-teal-500/10 to-teal-50",
    hoverBorder: "hover:border-teal-300",
    tagColor: "text-teal-600 bg-teal-50",
    treatments: ["TKR / THR Rehabilitation", "Scar Tissue Management", "Progressive ROM Exercises", "Strength & Conditioning"],
  },
  {
    icon: <IconShoulder size={22} />,
    title: "Frozen Shoulder",
    tags: "Mobilization · MFR Protocols",
    description: "Specialized shoulder rehabilitation with myofascial release and progressive mobilization.",
    color: "from-sky-500/10 to-sky-50",
    hoverBorder: "hover:border-sky-300",
    tagColor: "text-sky-600 bg-sky-50",
    treatments: ["Joint Capsule Mobilization", "Scapular Stabilization", "Pain Management Modalities", "Overhead Reach Restoration"],
  },
  {
    icon: <IconElder size={22} />,
    title: "Geriatric Care",
    tags: "Fall Prevention · Elder Mobility",
    description: "Compassionate elder care focused on maintaining independence and preventing falls.",
    color: "from-rose-500/10 to-rose-50",
    hoverBorder: "hover:border-rose-300",
    tagColor: "text-rose-600 bg-rose-50",
    treatments: ["Fall Risk Assessment", "Osteoarthritis Management", "Balance & Coordination Drills", "Home Ergonomics Guidance"],
  },
];

export default function Conditions() {
  // मोडल के लिए स्टेट
  const [selectedCondition, setSelectedCondition] = useState<typeof conditions[0] | null>(null);

  return (
    <section id="conditions" className="py-20 lg:py-28 bg-navy-50/40 relative">
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none opacity-30"
        style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(10,17,40,0.04) 1px, transparent 0)", backgroundSize: "32px 32px" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ─── Header ─── */}
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white text-navy-600 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5 shadow-sm border border-navy-100">
            <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
            Our Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-serif text-navy-900 mb-5 leading-tight">
            Expert Care for <span className="text-gold-500">Complex Conditions</span>
          </h2>
          <p className="text-navy-400 text-base sm:text-lg leading-relaxed">
            Specialized protocols designed by leading clinical experts for optimal recovery outcomes.
          </p>
        </div>

        {/* ─── Grid ─── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {conditions.map((c) => (
            <div
              key={c.title}
              onClick={() => setSelectedCondition(c)}
              className={`group card-hover block bg-white rounded-2xl p-6 border-2 border-navy-100/80 ${c.hoverBorder} transition-all relative overflow-hidden cursor-pointer text-left`}
            >
              {/* Gradient corner */}
              <div className={`absolute -top-16 -right-16 w-32 h-32 bg-gradient-to-bl ${c.color} rounded-full opacity-60 group-hover:opacity-100 transition-opacity`} />

              <div className="relative">
                {/* Icon */}
                <div className="w-14 h-14 bg-white rounded-2xl border border-navy-100 shadow-sm flex items-center justify-center text-gold-500 mb-5 group-hover:scale-110 group-hover:shadow-md transition-all">
                  {c.icon}
                </div>

                {/* Title */}
                <h3 className="text-[17px] font-extrabold font-serif text-navy-900 mb-2 group-hover:text-gold-600 transition-colors">
                  {c.title}
                </h3>

                {/* Tags */}
                <span className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wide uppercase mb-3 ${c.tagColor}`}>
                  {c.tags}
                </span>

                {/* Description */}
                <p className="text-navy-500 text-[13px] leading-relaxed mb-4">
                  {c.description}
                </p>

                {/* CTA */}
                <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-navy-700 group-hover:text-gold-500 transition-colors">
                  Learn More
                  <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Condition Details Modal ─── */}
      {selectedCondition && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={() => setSelectedCondition(null)} />

          {/* Modal Content */}
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl modal-in z-10 overflow-hidden">
            {/* Top decorative gradient based on condition color */}
            <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${selectedCondition.color.replace('from-', 'from-').replace('/10', '').replace('to-', 'to-').replace('/50', '')}`} />

            <button
              onClick={() => setSelectedCondition(null)}
              className="absolute top-5 right-5 w-8 h-8 bg-navy-50 rounded-full flex items-center justify-center text-navy-900 hover:bg-navy-200 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-14 bg-navy-50 rounded-2xl flex items-center justify-center text-gold-500 shadow-sm border border-navy-100">
                {selectedCondition.icon}
              </div>
              <div>
                <h3 className="text-xl font-extrabold font-serif text-navy-900 leading-tight">
                  {selectedCondition.title}
                </h3>
                <span className={`inline-block px-2 py-0.5 mt-1.5 rounded text-[9px] font-bold uppercase tracking-widest ${selectedCondition.tagColor}`}>
                  {selectedCondition.tags.split(' · ')[0]} Specialist
                </span>
              </div>
            </div>

            <p className="text-navy-500 text-sm leading-relaxed mb-6">
              {selectedCondition.description}
            </p>

            <div className="bg-navy-50/50 rounded-2xl p-5 border border-navy-100 mb-6">
              <h4 className="text-navy-900 font-bold text-sm mb-3 flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Our Clinical Protocol Includes:
              </h4>
              <ul className="space-y-2.5">
                {selectedCondition.treatments.map((treatment, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[13px] text-navy-700 font-medium">
                    <svg className="w-3.5 h-3.5 text-gold-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {treatment}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3 mt-auto">
              <button
                onClick={() => setSelectedCondition(null)}
                className="px-5 py-3 border-2 border-navy-200 text-navy-700 font-bold text-xs rounded-xl hover:bg-navy-50 transition-colors"
              >
                Close
              </button>
              <a
                href="#hero-form"
                onClick={() => setSelectedCondition(null)}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-gold-500/20 hover:from-gold-400 transition-all"
              >
                Book Assessment
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}