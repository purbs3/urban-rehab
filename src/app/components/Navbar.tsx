"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/lib/i18n";
import { IconSparkle } from "./icons";
import CampFollowUpModal from "./CampFollowUpModal"; // कैम्प मोडल इम्पोर्ट किया

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [campModalOpen, setCampModalOpen] = useState(false); // मोडल की स्टेट मैनेज करने के लिए
  const { lang, setLang } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: lang === "en" ? "Services" : "सेवाएं", href: "#services" },
    { label: lang === "en" ? "AI Checker" : "AI चेकर", href: "#ai-checker", highlight: true },
    { label: lang === "en" ? "Exercises" : "व्यायाम", href: "#exercise-library" },
    { label: lang === "en" ? "Shop" : "शॉप", href: "#shop" },
    { label: lang === "en" ? "Care+" : "केयर+", href: "#subscription" },
    { label: lang === "en" ? "Family" : "परिवार", href: "#family-dashboard" },
  ];

  return (
    <>
      {/* ─── Announcement Bar ─── */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 text-navy-900">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center h-8 text-xs font-semibold tracking-wide">
          <span className="hidden sm:inline-flex items-center gap-1">
            <IconSparkle size={14} className="text-navy-900" />{lang === "en" ? " Book today & get your first consultation FREE" : " आज बुक करें और पहला परामर्श मुफ्त पाएं"}
          </span>
          <span className="sm:hidden flex items-center gap-1">
            <IconSparkle size={14} className="text-navy-900" />{lang === "en" ? " First consultation FREE" : " पहला परामर्श मुफ्त"}
          </span>
          <span className="mx-2 opacity-40">|</span>
          <a href="#hero-form" className="underline underline-offset-2 hover:no-underline font-bold">
            {lang === "en" ? "Claim Now →" : "अभी पाएं →"}
          </a>
        </div>
      </div>

      {/* ─── Main Nav ─── */}
      <nav
        className={`fixed top-8 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? "bg-navy-950/95 backdrop-blur-2xl shadow-2xl shadow-navy-950/30 border-b border-navy-700/30"
          : "bg-navy-900/80 backdrop-blur-md border-b border-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px]">
            {/* Logo */}
            <a href="/" className="flex items-center group shrink-0 py-1">
              <img
                src="/urban-rehab-logo.png"
                alt="Urban Rehab Logo"
                className="h-16 sm:h-20 lg:h-24 w-auto object-contain transition-all duration-300 group-hover:scale-108 brightness-130 contrast-45 drop-shadow-[0_0_18px_rgba(255,255,255,0.15)]"
              />
              <div className="flex flex-col">
                <span className="text-[19px] font-extrabold font-serif tracking-widest text-white leading-none">
                  URBAN<span className="text-gold-400">.</span>
                </span>
                <span className="text-[10px] font-bold tracking-[0.3em] text-gold-400/80 uppercase leading-none mt-0.5">
                  Rehab
                </span>
              </div>
            </a>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`relative px-3 py-2 text-[13px] font-medium transition-colors group ${link.highlight ? "text-gold-400 hover:text-gold-300" : "text-navy-200 hover:text-white"
                    }`}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-gold-400 to-gold-500 rounded-full group-hover:w-3/4 transition-all duration-300" />
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-2">
              {/* Camp Follow-up Trigger for Desktop with SVG */}
              <button
                onClick={() => setCampModalOpen(true)}
                className="flex items-center gap-1.5 text-[11px] bg-gold-400/10 border border-gold-400/30 text-gold-400 hover:bg-gold-400/20 px-3 py-2 rounded-xl font-bold transition-all shrink-0"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 21h18M3 21l9-18 9 18M9 21v-4h6v4" />
                </svg>
                {lang === "en" ? "Camp Follow-up" : "कैम्प फॉलो-अप"}
              </button>

              {/* Language toggle */}
              <button
                onClick={() => setLang(lang === "en" ? "hi" : "en")}
                className="flex items-center gap-1.5 px-3 py-2 border border-navy-600/50 rounded-xl text-[12px] font-bold text-navy-200 hover:text-gold-400 hover:border-gold-400/50 transition-all shrink-0"
                title="Toggle Language"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
                {lang === "en" ? "हिं" : "EN"}
              </button>

              <a
                href="#"
                className="inline-flex items-center gap-2 px-4 py-2 border border-navy-500/60 rounded-xl text-[13px] font-medium text-navy-200 hover:text-gold-400 hover:border-gold-400/50 transition-all shrink-0"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {lang === "en" ? "Login" : "लॉगिन"}
              </a>

              <a
                href="#hero-form"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-bold text-[13px] rounded-xl hover:from-gold-400 hover:to-gold-300 transition-all shadow-lg shadow-gold-500/25 hover:shadow-gold-500/40 hover:-translate-y-0.5 active:translate-y-0 shrink-0"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {lang === "en" ? "Book Now" : "बुक करें"}
              </a>
            </div>

            {/* Mobile toggle */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={() => setLang(lang === "en" ? "hi" : "en")}
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-navy-600/50 text-navy-200 hover:text-gold-400 transition-all text-xs font-bold"
              >
                {lang === "en" ? "हिं" : "EN"}
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="relative w-10 h-10 flex items-center justify-center rounded-xl text-navy-200 hover:text-gold-400 hover:bg-navy-800/60 transition-all"
                aria-label="Toggle menu"
              >
                <div className="relative w-5 h-4 flex flex-col justify-between">
                  <span className={`block h-0.5 w-5 bg-current rounded-full transition-all duration-300 origin-center ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
                  <span className={`block h-0.5 w-5 bg-current rounded-full transition-all duration-200 ${mobileOpen ? "opacity-0 scale-0" : ""}`} />
                  <span className={`block h-0.5 w-5 bg-current rounded-full transition-all duration-300 origin-center ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`lg:hidden absolute top-full left-0 right-0 bg-navy-950/98 backdrop-blur-2xl border-t border-navy-800/50 transition-all duration-400 origin-top ${mobileOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"
            }`}
        >
          <div className="px-5 py-6 space-y-1">
            {/* Camp Follow-up Trigger for Mobile Drawer with SVG */}
            <button
              onClick={() => { setMobileOpen(false); setCampModalOpen(true); }}
              className="flex items-center justify-center gap-2 w-full px-4 py-3 mb-2 bg-gold-400/10 border border-gold-400/30 text-gold-400 rounded-xl font-bold text-sm"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 21h18M3 21l9-18 9 18M9 21v-4h6v4" />
              </svg>
              {lang === "en" ? "Camp Patient Follow-up" : "कैम्प मरीज फॉलो-अप"}
            </button>

            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 text-sm hover:bg-navy-800/40 rounded-xl transition-all ${link.highlight ? "text-gold-400 hover:text-gold-300" : "text-navy-200 hover:text-gold-400"
                  }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 border-t border-navy-800/50 space-y-3">
              <a href="/login" onClick={() => setMobileOpen(false)} className="flex items-center justify-center gap-2 w-full px-4 py-3 border border-navy-600/60 rounded-xl text-sm text-navy-200 hover:text-gold-400 hover:border-gold-400/40 transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {lang === "en" ? "Patient Login" : "मरीज़ लॉगिन"}
              </a>
              <a href="#hero-form" onClick={() => setMobileOpen(false)} className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-bold text-sm rounded-xl">
                {lang === "en" ? "Book Now" : "अभी बुक करें"}
              </a>
            </div>
          </div>
        </div>
      </nav >

      {/* Camp Modal Overlay Mount Component */}
      < CampFollowUpModal isOpen={campModalOpen} onClose={() => setCampModalOpen(false)
      } />
    </>
  );
}