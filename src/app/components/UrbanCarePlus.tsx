"use client";

import { useState, type ReactNode } from "react";
import { IconVip, IconCoin, IconGamepad, IconStethoscope, IconStar } from "./icons";
const ucIcons: Record<string, ReactNode> = {
  vip: <IconVip size={22} className="text-gold-400" />,
  coin: <IconCoin size={22} className="text-gold-400" />,
  gamepad: <IconGamepad size={22} className="text-gold-400" />,
  stethoscope: <IconStethoscope size={22} className="text-gold-400" />,
};

const plans = [
  {
    id: "basic",
    name: "Care Basic",
    nameHi: "केयर बेसिक",
    monthlyPrice: 999,
    yearlyPrice: 9999,
    yearlyMonthly: 833,
    description: "Essential coverage for individual recovery needs.",
    features: [
      { text: "2 Home Visits / Month", included: true },
      { text: "Unlimited TeleRehab Sessions", included: true },
      { text: "10% off on Shop Products", included: true },
      { text: "Basic HEP Access", included: true },
      { text: "Email Support", included: true },
      { text: "Priority Booking", included: false },
      { text: "Dedicated Care Manager", included: false },
      { text: "Family Members", included: false },
    ],
    color: "border-navy-200 bg-white",
    buttonStyle: "bg-navy-900 text-white hover:bg-navy-800",
    popular: false,
  },
  {
    id: "pro",
    name: "Care Pro",
    nameHi: "केयर प्रो",
    monthlyPrice: 2499,
    yearlyPrice: 24999,
    yearlyMonthly: 2083,
    description: "Complete care with priority access and premium benefits.",
    features: [
      { text: "5 Home Visits / Month", included: true },
      { text: "Unlimited TeleRehab Sessions", included: true },
      { text: "20% off on Shop Products", included: true },
      { text: "Full HEP Access + Gamification", included: true },
      { text: "24/7 WhatsApp Support", included: true },
      { text: "Priority Booking", included: true },
      { text: "Dedicated Care Manager", included: true },
      { text: "Family Members", included: false },
    ],
    color: "border-gold-400 bg-gradient-to-b from-gold-50/50 to-white ring-2 ring-gold-400/30",
    buttonStyle: "bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 hover:from-gold-400 hover:to-gold-300 shadow-lg shadow-gold-500/20",
    popular: true,
  },
  {
    id: "family",
    name: "Care Family",
    nameHi: "केयर फैमिली",
    monthlyPrice: 3999,
    yearlyPrice: 39999,
    yearlyMonthly: 3333,
    description: "Premium family coverage with unlimited access for up to 4 members.",
    features: [
      { text: "10 Home Visits / Month", included: true },
      { text: "Unlimited TeleRehab Sessions", included: true },
      { text: "30% off on Shop Products", included: true },
      { text: "Full HEP Access + Gamification", included: true },
      { text: "24/7 WhatsApp Support", included: true },
      { text: "Priority Booking", included: true },
      { text: "Dedicated Care Manager", included: true },
      { text: "Up to 4 Family Members", included: true },
    ],
    color: "border-navy-200 bg-white",
    buttonStyle: "bg-navy-900 text-white hover:bg-navy-800",
    popular: false,
  },
];

const benefits = [
  { icon: "vip", title: "Priority Access", desc: "Skip the queue with priority booking for all services" },
  { icon: "coin", title: "Exclusive Savings", desc: "Up to 30% off on products and additional sessions" },
  { icon: "gamepad", title: "Gamified Recovery", desc: "Full access to our HEP portal with rewards" },
  { icon: "stethoscope", title: "Care Manager", desc: "Dedicated manager for personalized care coordination" },
];

export default function UrbanCarePlus() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");

  return (
    <section id="subscription" className="py-20 lg:py-28 bg-navy-900 relative overflow-hidden noise-overlay">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-gold-400/[0.04] to-transparent rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-400/[0.08] border border-gold-400/20 text-gold-400 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5">
            <span className="w-1.5 h-1.5 bg-gold-400 rounded-full" />
            Urban Care+ Membership
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-serif text-white mb-5 leading-tight">
            Unlimited Care. <span className="text-gold-gradient">One Subscription.</span>
          </h2>
          <p className="text-navy-300/80 text-base sm:text-lg leading-relaxed mb-8">
            Join Urban Care+ for priority access, exclusive discounts, gamified recovery tracking, and dedicated care management.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-3 p-1.5 bg-navy-800/60 border border-navy-700/50 rounded-xl">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${
                billingCycle === "monthly"
                  ? "bg-white text-navy-900 shadow-md"
                  : "text-navy-300 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-5 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${
                billingCycle === "yearly"
                  ? "bg-white text-navy-900 shadow-md"
                  : "text-navy-300 hover:text-white"
              }`}
            >
              Yearly
              <span className="px-2 py-0.5 bg-emerald-500 text-white text-[10px] font-extrabold rounded-md">
                Save 17%
              </span>
            </button>
          </div>
        </div>

        {/* Plans grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative card-hover rounded-2xl border-2 ${plan.color} p-7 flex flex-col transition-all ${
                plan.popular ? "md:-mt-4 md:pb-10" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-5 py-1 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 text-[10px] font-extrabold rounded-full uppercase tracking-[0.15em] shadow-lg shadow-gold-500/25 whitespace-nowrap">
                  <svg className="w-3.5 h-3.5 inline -mt-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" /></svg> Most Popular
                </div>
              )}

              {/* Plan header */}
              <div className="mb-6">
                <h3 className="text-xl font-extrabold font-serif text-navy-900 mb-1">{plan.name}</h3>
                <p className="text-navy-500 text-sm">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-navy-900 font-serif">
                    ₹{billingCycle === "monthly" ? plan.monthlyPrice.toLocaleString() : plan.yearlyMonthly.toLocaleString()}
                  </span>
                  <span className="text-navy-400 text-sm">/month</span>
                </div>
                {billingCycle === "yearly" && (
                  <p className="text-emerald-600 text-sm font-semibold mt-1">
                    ₹{plan.yearlyPrice.toLocaleString()} billed yearly
                  </p>
                )}
              </div>

              {/* Features */}
              <div className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <div key={feature.text} className="flex items-center gap-2.5 text-[13px]">
                    {feature.included ? (
                      <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4 text-navy-300 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    )}
                    <span className={feature.included ? "text-navy-700" : "text-navy-400"}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <a
                href="#hero-form"
                className={`inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm transition-all ${plan.buttonStyle}`}
              >
                Subscribe Now
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* Benefits bar */}
        <div className="bg-navy-800/60 border border-navy-700/40 rounded-2xl p-8">
          <h3 className="text-center text-white font-bold text-lg mb-8">Why Urban Care+?</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="text-center">
                <div className="w-14 h-14 mx-auto bg-gold-400/10 border border-gold-400/20 rounded-2xl flex items-center justify-center mb-3">
                  {ucIcons[b.icon]}
                </div>
                <h4 className="text-white font-bold text-sm mb-1">{b.title}</h4>
                <p className="text-navy-400 text-xs leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
