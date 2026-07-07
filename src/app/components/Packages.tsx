"use client";

import { useState, type ReactNode } from "react";
import CheckoutModal from "./CheckoutModal";
import { IconBrain, IconLightning, IconYoga } from "./icons";
const pkgIcons: Record<string, ReactNode> = { brain: <IconBrain size={26} className="text-gold-400" />, lightning: <IconLightning size={26} className="text-gold-400" />, yoga: <IconYoga size={26} className="text-gold-400" /> };

const packages = [
  {
    tag: "Most Comprehensive",
    title: "SCI / Stroke Recovery",
    duration: "15 Days",
    price: "₹24,999",
    originalPrice: "₹35,000",
    savings: "Save ₹10,001",
    description:
      "Intensive program for spinal cord injury and stroke patients, combining daily expert therapy with weekly consultant reviews.",
    features: [
      "Daily home-visits by certified neuro-physio",
      "Weekly Consultant Review & Progress Report",
      "Customized neuroplasticity exercise chart",
      "Caregiver training & education sessions",
      "24/7 WhatsApp clinical support",
    ],
    highlight: true,
    icon: "brain",
    accentBorder: "border-gold-400/50",
    accentBg: "from-gold-400/15 via-gold-500/5 to-navy-800",
  },
  {
    tag: "Performance Focused",
    title: "Athlete Comeback",
    duration: "7 Days",
    price: "₹12,999",
    originalPrice: "₹18,000",
    savings: "Save ₹5,001",
    description:
      "Get back in the game with intensive sports rehab combining advanced therapeutic techniques and performance metrics.",
    features: [
      "Intensive sports-specific rehab sessions",
      "Cryotherapy & cold compression therapy",
      "Muscle Energy Technique (MET) protocols",
      "Performance assessment & screening",
      "Return-to-sport clearance plan",
    ],
    highlight: false,
    icon: "lightning",
    accentBorder: "border-navy-700/50",
    accentBg: "from-navy-800/80 to-navy-800",
  },
  {
    tag: "100% Online",
    title: "The Posture Fix",
    duration: "4 Sessions",
    price: "₹3,999",
    originalPrice: "₹6,000",
    savings: "Save ₹2,001",
    description:
      "Convenient online posture correction and pain prevention program — guided by experts from the comfort of your home.",
    features: [
      "4 expert video consultation sessions",
      "Customized digital exercise chart",
      "Posture analysis & ergonomic review",
      "Weekly progress tracking dashboard",
      "Email & chat follow-up support",
    ],
    highlight: false,
    icon: "yoga",
    accentBorder: "border-navy-700/50",
    accentBg: "from-navy-800/80 to-navy-800",
  },
];

export default function Packages() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <section id="packages" className="py-20 lg:py-28 bg-navy-950 relative overflow-hidden noise-overlay">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-gold-400/[0.04] to-transparent rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ─── Header ─── */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-400/[0.08] border border-gold-400/20 text-gold-400 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5">
            <span className="w-1.5 h-1.5 bg-gold-400 rounded-full" />
            Recovery Plans
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-serif text-white mb-5 leading-tight">
            Structured Plans for{" "}
            <span className="text-gold-gradient">Assured Recovery</span>
          </h2>
          <p className="text-navy-300/80 text-base sm:text-lg leading-relaxed">
            Choose a plan that fits your condition. Every plan includes expert guidance, measurable outcomes, and dedicated support.
          </p>
        </div>

        {/* ─── Package Cards ─── */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.title}
              className={`card-hover relative rounded-2xl p-7 sm:p-8 flex flex-col bg-gradient-to-b ${pkg.accentBg} border-2 ${pkg.accentBorder} transition-all ${
                pkg.highlight ? "ring-1 ring-gold-400/20 md:-mt-3 md:pb-10" : ""
              }`}
            >
              {pkg.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-5 py-1.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 text-[10px] font-extrabold rounded-full uppercase tracking-[0.15em] shadow-lg shadow-gold-500/25 whitespace-nowrap">
                  <svg className="w-3.5 h-3.5 inline -mt-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" /></svg> Recommended
                </div>
              )}

              {/* Header row */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span>{pkgIcons[pkg.icon]}</span>
                  <span className="px-3 py-1 bg-navy-700/50 border border-navy-600/40 text-navy-300 text-[11px] font-bold rounded-full tracking-wide">
                    {pkg.duration}
                  </span>
                </div>
                <span className="px-2.5 py-1 bg-emerald-500/15 border border-emerald-400/30 text-emerald-400 text-[10px] font-bold rounded-md">
                  {pkg.savings}
                </span>
              </div>

              {/* Tag */}
              <span className="text-gold-400/80 text-[10px] font-bold uppercase tracking-[0.15em] mb-1.5">
                {pkg.tag}
              </span>

              {/* Title */}
              <h3 className="text-xl font-extrabold font-serif text-white mb-4">{pkg.title}</h3>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-3xl font-extrabold text-white font-serif">{pkg.price}</span>
                <span className="text-navy-500 line-through text-sm">{pkg.originalPrice}</span>
              </div>

              {/* Description */}
              <p className="text-navy-300/70 text-[13px] leading-relaxed mb-6">
                {pkg.description}
              </p>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-navy-600/40 to-transparent mb-6" />

              {/* Features */}
              <div className="space-y-3 mb-8 flex-1">
                {pkg.features.map((f) => (
                  <div key={f} className="flex items-start gap-2.5 text-[13px] text-navy-200/90">
                    <svg className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button
                onClick={() => pkg.highlight ? setCheckoutOpen(true) : undefined}
                className={`inline-flex items-center justify-center gap-2 w-full py-4 rounded-xl font-bold text-sm transition-all group/btn ${
                  pkg.highlight
                    ? "bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 hover:from-gold-400 hover:to-gold-300 shadow-xl shadow-gold-500/20 pulse-gold"
                    : "bg-white/[0.08] text-white border border-navy-600/60 hover:bg-white/[0.14] hover:border-gold-400/30"
                }`}
              >
                {pkg.highlight ? "Buy Now — EMI Available" : "Get This Plan"}
                <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* ─── Bottom note ─── */}
        <div className="text-center mt-12">
          <p className="text-navy-400/70 text-sm">
            Need a custom plan?{" "}
            <a href="#hero-form" className="text-gold-400 font-bold hover:text-gold-300 underline underline-offset-4 transition-colors">
              Talk to our expert
            </a>{" "}
            for a personalized assessment — it&apos;s free.
          </p>
        </div>
      </div>

      <CheckoutModal isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </section>
  );
}
