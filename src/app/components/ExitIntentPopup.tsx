"use client";

import { useState, useEffect, useCallback } from "react";
import { IconDumbbell, IconApple, IconPill, IconClipboard, IconLock, IconNoSpam, IconInstant } from "./icons";

export default function ExitIntentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [error, setError] = useState("");

  const showPopup = useCallback(() => {
    if (dismissed || sent || isOpen) return;
    setIsOpen(true);
  }, [dismissed, sent, isOpen]);

  useEffect(() => {
    // Exit-intent: fires when cursor leaves the viewport top
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 5) {
        showPopup();
      }
    };

    // Also show after 45s of inactivity on mobile (no mouse)
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    let scrollTimeout: ReturnType<typeof setTimeout> | null = null;

    const handleScroll = () => {
      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        // User stopped scrolling for 8s — possible exit signal on mobile
        const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
        if (scrollPercent > 0.3) {
          showPopup();
        }
      }, 8000);
    };

    if (isMobile) {
      window.addEventListener("scroll", handleScroll, { passive: true });
    } else {
      document.addEventListener("mouseleave", handleMouseLeave);
    }

    // Fallback: show after 60s regardless
    const fallback = setTimeout(() => { showPopup(); }, 60000);

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(fallback);
      if (scrollTimeout) clearTimeout(scrollTimeout);
    };
  }, [showPopup]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "WhatsApp Guide Request",
          mobile,
          mode: "whatsapp_guide",
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Something went wrong.");
        return;
      }
      setSent(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setDismissed(true);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center px-4 backdrop-in">
      {/* ─── Backdrop ─── */}
      <div
        className="absolute inset-0 bg-navy-950/60 backdrop-blur-md"
        onClick={handleClose}
      />

      {/* ─── Modal ─── */}
      <div
        className="relative w-full max-w-md modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white rounded-3xl shadow-2xl shadow-navy-950/30 overflow-hidden">
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-10 w-8 h-8 bg-navy-800/50 hover:bg-navy-700 backdrop-blur-sm rounded-full flex items-center justify-center text-navy-200 hover:text-white transition-all"
            aria-label="Close popup"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* ─── Top visual band ─── */}
          <div className="bg-navy-900 px-6 pt-8 pb-10 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold-400/[0.06] rounded-full blur-2xl" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-gold-500/[0.05] rounded-full blur-2xl" />

            {/* Grid texture */}
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

            <div className="relative text-center">
              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-gold-400 via-gold-500 to-gold-600 flex items-center justify-center shadow-xl shadow-gold-500/30">
                <svg className="w-8 h-8 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>

              {/* Headline */}
              <h2 className="text-2xl sm:text-[1.7rem] font-extrabold font-serif text-white leading-tight mb-3">
                Don&apos;t Leave Your Recovery{" "}
                <span className="text-gold-gradient">to Chance</span>
              </h2>

              <p className="text-navy-300/90 text-sm leading-relaxed max-w-xs mx-auto">
                Get our <strong className="text-white">FREE Digital Recovery Guide</strong> — expert exercises, pain management tips, and diet plans curated by Dr. Purab Sinha&apos;s team.
              </p>
            </div>
          </div>

          {/* ─── Form section ─── */}
          <div className="px-6 py-6 -mt-4 relative">
            {/* What's inside */}
            <div className="bg-navy-50/60 rounded-xl p-4 mb-5 border border-navy-100/70">
              <p className="text-navy-600 text-[11px] font-bold uppercase tracking-wider mb-2.5">
                Inside the guide:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { icon: <IconDumbbell size={16} className="text-gold-500" />, text: "15 Home Exercises" },
                  { icon: <IconApple size={16} className="text-gold-500" />, text: "Recovery Diet Plan" },
                  { icon: <IconPill size={16} className="text-gold-500" />, text: "Pain Management" },
                  { icon: <IconClipboard size={16} className="text-gold-500" />, text: "Daily Checklist" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-2 text-[12px] text-navy-700 font-medium">
                    {item.icon}
                    {item.text}
                  </div>
                ))}
              </div>
            </div>

            {sent ? (
              /* ── Success state ── */
              <div className="text-center py-4 fade-in-up">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-navy-900 font-extrabold text-lg font-serif mb-1">
                  Check Your WhatsApp! 🎉
                </h3>
                <p className="text-navy-500 text-sm mb-5 max-w-xs mx-auto">
                  Your free Recovery Guide will arrive on <strong className="text-navy-700">+91 {mobile}</strong> within 2 minutes.
                </p>
                <button
                  onClick={handleClose}
                  className="px-6 py-2.5 bg-navy-900 text-white font-bold text-sm rounded-xl hover:bg-navy-800 transition-all"
                >
                  Continue Browsing
                </button>
              </div>
            ) : (
              /* ── Form ── */
              <form onSubmit={handleSubmit}>
                <label className="block text-navy-700 text-xs font-bold mb-2">
                  Your WhatsApp Number
                </label>
                <div className="flex gap-2.5 mb-3">
                  <div className="relative flex-1">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy-400 text-sm font-bold">
                      +91
                    </span>
                    <input
                      type="tel"
                      placeholder="Enter mobile number"
                      value={mobile}
                      onChange={(e) =>
                        setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                      }
                      className="w-full pl-12 pr-4 py-3.5 bg-navy-50/60 border-2 border-navy-200 rounded-xl text-navy-900 text-sm font-medium placeholder:text-navy-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    />
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-3 py-2 mb-3">
                    <svg className="w-4 h-4 text-red-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span className="text-red-600 text-xs font-medium">{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || mobile.length < 10}
                  className="w-full py-4 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-extrabold text-sm rounded-xl hover:from-emerald-500 hover:to-emerald-400 transition-all shadow-lg shadow-emerald-500/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 group"
                >
                  {loading ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      {/* WhatsApp icon */}
                      <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      Send to My WhatsApp
                    </>
                  )}
                </button>

                {/* Trust micro-copy */}
                <div className="flex items-center justify-center gap-4 mt-4">
                  {[
                    { icon: <IconLock size={12} className="text-gold-400/70" />, text: "100% Free" },
                    { icon: <IconNoSpam size={12} className="text-gold-400/70" />, text: "No Spam" },
                    { icon: <IconInstant size={12} className="text-gold-400/70" />, text: "Instant" },
                  ].map((t) => (
                    <span key={t.text} className="flex items-center gap-1 text-navy-400 text-[10px] font-semibold">
                      {t.icon}
                      {t.text}
                    </span>
                  ))}
                </div>
              </form>
            )}

            {/* Footer: powered by */}
            <div className="text-center mt-5 pt-4 border-t border-navy-100/60">
              <p className="text-navy-400 text-[10px] font-medium">
                By Dr. Purab Sinha&apos;s Clinical Team • Urban Rehab × NPRC Global
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
