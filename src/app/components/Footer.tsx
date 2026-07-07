import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-300 relative">
      {/* ─── CTA Banner ─── */}
      <div className="border-b border-navy-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="relative bg-gradient-to-br from-navy-800/80 via-navy-900/60 to-navy-800/80 border border-gold-400/15 rounded-3xl p-8 sm:p-14 text-center overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-gold-400/[0.04] rounded-full blur-3xl pointer-events-none" />
            <div className="relative">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-serif text-white mb-4">
                Ready to Start Your Recovery?
              </h3>
              <p className="text-navy-300/70 mb-8 max-w-md mx-auto text-sm sm:text-base">
                Don&apos;t let pain hold you back. Get expert, evidence-based care today. Your first consultation is on us.
              </p>
              <a
                href="#hero-form"
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-sm rounded-xl hover:from-gold-400 hover:to-gold-300 transition-all shadow-xl shadow-gold-500/20 uppercase tracking-[0.12em] pulse-gold group"
              >
                Book Your Free Consultation
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Footer Grid ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-5">
              {/* नया लोगो यहाँ लगाया गया है */}
              <img
                src="/urban-rehab-logo.png"
                alt="Urban Rehab Logo"
                className="h-16 sm:h-20 lg:h-24 w-auto object-contain brightness-130 contrast-45 drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]"
              />
              <div className="flex flex-col">
                <span className="text-[19px] font-extrabold font-serif tracking-widest text-white leading-none">
                  URBAN<span className="text-gold-400">.</span>
                </span>
                <span className="text-[10px] font-bold tracking-[0.3em] text-gold-400/80 uppercase leading-none mt-0.5">
                  Rehab
                </span>
              </div>
            </div>
            <p className="text-navy-400/70 text-sm leading-relaxed mb-6 max-w-xs">
              Premium Physiotherapy &amp; Advanced Rehabilitation in Patna, Bihar. Restoring motion, wherever you are.
            </p>
            <div className="flex gap-2.5">
              {[
                { label: "Facebook", path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
                { label: "Instagram", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
                { label: "YouTube", path: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
                { label: "LinkedIn", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
              ].map((s) => (
                <a key={s.label} href="#" className="w-9 h-9 bg-navy-800/60 border border-navy-700/40 rounded-lg flex items-center justify-center text-navy-400 hover:text-gold-400 hover:bg-navy-800 hover:border-gold-400/30 transition-all" aria-label={s.label}>
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d={s.path} /></svg>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-xs mb-5 uppercase tracking-[0.2em]">Services</h4>
            <ul className="space-y-3">
              {[
                { label: "Home Physiotherapy", href: "#services" },
                { label: "Clinic Visit", href: "#services" },
                { label: "TeleRehab", href: "#services" },
                { label: "Pain Map", href: "#painmap" },
                { label: "Shop Products", href: "#shop" },
              ].map((l) => (
                <li key={l.label}><a href={l.href} className="text-[13px] text-navy-400/70 hover:text-gold-400 transition-colors">{l.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Membership */}
          <div>
            <h4 className="text-white font-bold text-xs mb-5 uppercase tracking-[0.2em]">Membership</h4>
            <ul className="space-y-3">
              {[
                { label: "Urban Care+", href: "#subscription" },
                { label: "Patient Portal", href: "#portal" },
                { label: "HEP Exercises", href: "#portal" },
                { label: "Recovery Packages", href: "#packages" },
                { label: "Partner with Us", href: "#partner" },
              ].map((l) => (
                <li key={l.label}><a href={l.href} className="text-[13px] text-navy-400/70 hover:text-gold-400 transition-colors">{l.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Learn */}
          <div>
            <h4 className="text-white font-bold text-xs mb-5 uppercase tracking-[0.2em]">Learn</h4>
            <ul className="space-y-3">
              {[
                { label: "Academy", href: "#academy" },
                { label: "Webinars", href: "#academy" },
                { label: "Masterclasses", href: "#academy" },
                { label: "Conditions", href: "#conditions" },
                { label: "Success Stories", href: "#testimonials" },
              ].map((l) => (
                <li key={l.label}><a href={l.href} className="text-[13px] text-navy-400/70 hover:text-gold-400 transition-colors">{l.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-xs mb-5 uppercase tracking-[0.2em]">Contact</h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 text-gold-400/70 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-[13px] text-navy-400/70">Patna, Bihar, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-gold-400/70 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-[13px] text-navy-400/70">+91 76448 65116</span>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-gold-400/70 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-[13px] text-navy-400/70">contact@urbanrehab.in</span>
              </li>
            </ul>

            {/* Download App placeholder */}
            <div className="mt-6 pt-5 border-t border-navy-800/50">
              <p className="text-navy-500 text-[10px] font-bold uppercase tracking-wider mb-3">Coming Soon</p>
              <div className="flex gap-2">
                <div className="flex items-center gap-1.5 px-3 py-2 bg-navy-800/40 border border-navy-700/30 rounded-lg">
                  <svg className="w-4 h-4 text-navy-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                  </svg>
                  <span className="text-navy-400 text-[11px] font-semibold">iOS App</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-2 bg-navy-800/40 border border-navy-700/30 rounded-lg">
                  <svg className="w-4 h-4 text-navy-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.523 2.047l-5.27 9.18 5.502 9.593c.088.151.053.345-.08.452l-5.502 4.638c-.183.154-.456.059-.51-.178L6.26 11.227l5.503-9.594c.067-.116.202-.164.325-.116l5.354 2.296c.148.063.148.273.08.234zM3.477 21.953l5.27-9.18-5.502-9.593c-.088-.151-.053-.345.08-.452L8.827.09c.183-.154.456-.059.51.178l5.403 14.505-5.503 9.594c-.067.116-.202.164-.325.116l-5.354-2.296c-.148-.063-.148-.273-.081-.234z" />
                  </svg>
                  <span className="text-navy-400 text-[11px] font-semibold">Android</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Bottom Bar ─── */}
      <div className="border-t border-navy-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-navy-600 text-xs">
              © {new Date().getFullYear()} Urban Rehab. All Rights Reserved.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex gap-6">
                {[
                  { name: "Privacy Policy", path: "/privacy-policy" },
                  { name: "Terms of Service", path: "/terms-of-service" },
                  { name: "Refund Policy", path: "/refund-policy" },
                ].map((link) => (
                  <Link
                    key={link.name}
                    href={link.path}
                    className="text-navy-600 text-xs hover:text-navy-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
            <span className="text-navy-700">|</span>
            <span className="text-navy-500 text-xs">🌐 EN / हिंदी</span>
          </div>
        </div>
      </div>
    </footer >
  );
}
