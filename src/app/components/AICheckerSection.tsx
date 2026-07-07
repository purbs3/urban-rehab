"use client";

import { IconBrain, IconLightning, IconLock, IconTarget } from "./icons";
import { type ReactNode } from "react";

const featureIcons: Record<string, ReactNode> = {
  brain: <IconBrain size={22} className="text-gold-400" />,
  lightning: <IconLightning size={22} className="text-gold-400" />,
  lock: <IconLock size={22} className="text-gold-400" />,
  target: <IconTarget size={22} className="text-gold-400" />,
};

export default function AICheckerSection() {
  return (
    <section id="ai-checker" className="py-20 lg:py-28 bg-gradient-to-b from-navy-900 via-navy-950 to-navy-900 relative overflow-hidden noise-overlay">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-400/[0.03] rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
        {/* Animated gradient orbs */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-gold-400/[0.06] to-transparent rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-br from-blue-500/[0.04] to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: "2.5s" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-400/[0.08] border border-gold-400/20 text-gold-400 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5 shimmer-gold">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            AI-Powered Symptom Analysis
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-serif text-white mb-5 leading-tight">
            Intelligent Symptom <span className="text-gold-gradient">Checker</span>
          </h2>
          <p className="text-navy-300/80 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Our AI assistant analyzes your symptoms in real-time, identifies potential conditions, and recommends the right care pathway — all in a private, conversational experience.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {[
            {
              icon: "brain",
              title: "Smart Analysis",
              desc: "Clinician-trained AI that understands complex symptom patterns and medical context",
            },
            {
              icon: "lightning",
              title: "Instant Response",
              desc: "Get preliminary assessments in seconds with evidence-based clinical protocols",
            },
            {
              icon: "lock",
              title: "100% Private",
              desc: "Your conversations are encrypted and never shared with third parties",
            },
            {
              icon: "target",
              title: "Care Pathway",
              desc: "Get matched to the right service — Home Visit, Clinic, or Video Consult",
            },
          ].map((f) => (
            <div key={f.title} className="bg-navy-800/40 border border-navy-700/30 rounded-2xl p-6 hover:bg-navy-800/60 hover:border-gold-400/20 transition-all group">
              <div className="w-12 h-12 bg-gold-400/10 border border-gold-400/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {featureIcons[f.icon]}
              </div>
              <h4 className="text-white font-bold text-sm mb-2">{f.title}</h4>
              <p className="text-navy-400 text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Demo Chat Preview */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl shadow-navy-950/30 border border-navy-200/50 overflow-hidden">
            {/* Mock header */}
            <div className="bg-navy-900 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                  <svg className="w-5 h-5 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">Urban Rehab AI</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-navy-300 text-[11px]">Online — Ready to help</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-navy-800/60 border border-navy-700/50 rounded-lg">
                <svg className="w-3 h-3 text-gold-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
                <span className="text-navy-400 text-[9px] font-bold tracking-wider uppercase">Powered by AI</span>
              </div>
            </div>

            {/* Mock conversation */}
            <div className="px-5 py-5 space-y-4">
              {/* AI message */}
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div className="bg-navy-50/70 rounded-2xl rounded-tl-md px-4 py-3 max-w-[80%] border border-navy-100/60">
                  <p className="text-navy-700 text-[13px] leading-relaxed">
                    I&apos;m analyzing your symptoms. Based on the <strong className="text-navy-900">lower back pain radiating to your left leg</strong>, this pattern suggests possible <strong className="text-navy-900">Lumbar Disc Herniation</strong>.
                  </p>
                </div>
              </div>

              {/* User message */}
              <div className="flex gap-3 flex-row-reverse">
                <div className="w-8 h-8 rounded-lg bg-navy-900 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div className="bg-gradient-to-br from-navy-900 to-navy-800 rounded-2xl rounded-tr-md px-4 py-3 max-w-[80%]">
                  <p className="text-white text-[13px] leading-relaxed">
                    Yes, the pain is worse in the morning and when I sit for long periods. About 7/10 severity.
                  </p>
                </div>
              </div>

              {/* AI assessment card */}
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div className="bg-gold-50/60 rounded-2xl rounded-tl-md px-4 py-3 max-w-[85%] border border-gold-200/60">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-gold-400 text-navy-900 text-[9px] font-extrabold rounded-md uppercase tracking-wider">Assessment</span>
                  </div>
                  <p className="text-navy-700 text-[13px] leading-relaxed">
                    <strong className="text-navy-900">Condition:</strong> Lumbar Disc Herniation<br />
                    <strong className="text-navy-900">Urgency:</strong> Soon (24-48hrs)<br />
                    <strong className="text-navy-900">Recommended:</strong> Home Visit
                  </p>
                </div>
              </div>
            </div>

            {/* CTA bar */}
            <div className="px-5 pb-5">
              <button
                onClick={() => {
                  const btn = document.querySelector<HTMLButtonElement>('[aria-label="AI Symptom Checker"]');
                  if (btn) btn.click();
                }}
                className="w-full py-3.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-sm rounded-xl hover:from-gold-400 hover:to-gold-300 transition-all shadow-lg shadow-gold-500/25 flex items-center justify-center gap-2 pulse-gold"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                Start AI Symptom Check — It&apos;s Free
              </button>
              <p className="text-center text-navy-400 text-[10px] mt-2">
                Powered by advanced clinical AI • Private &amp; Secure • No login required
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
