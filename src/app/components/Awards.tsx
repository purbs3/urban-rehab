const awards = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: "Clinical Excellence",
    subtitle: "Evidence-Based Protocols",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "NPRC Global",
    subtitle: "International Standards",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Sports Partner",
    subtitle: "Official — Turf Arena",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Community Impact",
    subtitle: "NPRC Foundation Bihar",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "Data Privacy",
    subtitle: "HIPAA Compliant",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: "Advanced Tech",
    subtitle: "Latest Modalities",
  },
];

export default function Awards() {
  return (
    <section className="py-16 lg:py-20 bg-navy-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ─── Header ─── */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-400/[0.08] border border-gold-400/20 text-gold-400 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5">
            <span className="w-1.5 h-1.5 bg-gold-400 rounded-full" />
            Awards &amp; Recognitions
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-serif text-white leading-tight">
            Trusted. Certified. <span className="text-gold-gradient">Award-Winning.</span>
          </h2>
        </div>

        {/* ─── Awards Grid ─── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {awards.map((a) => (
            <div
              key={a.title}
              className="group flex flex-col items-center text-center p-5 rounded-2xl border border-navy-700/40 bg-navy-800/40 hover:bg-navy-800/80 hover:border-gold-400/30 transition-all"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-400/15 to-gold-500/5 border border-gold-400/20 flex items-center justify-center text-gold-400 mb-4 group-hover:scale-110 group-hover:from-gold-400/25 transition-all">
                {a.icon}
              </div>
              <h4 className="text-white text-sm font-bold mb-1">{a.title}</h4>
              <p className="text-navy-400 text-[11px] font-medium">{a.subtitle}</p>
            </div>
          ))}
        </div>

        {/* ─── Sports Partner Crest ─── */}
        <div className="mt-12 bg-gradient-to-r from-navy-800/80 via-navy-800/60 to-navy-800/80 border border-navy-700/40 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
          {/* Crest */}
          <div className="shrink-0">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-gold-400 via-gold-500 to-gold-600 flex items-center justify-center shadow-xl shadow-gold-500/20 relative">
              <div className="absolute inset-1 rounded-xl border-2 border-navy-900/20" />
              <div className="text-center">
                <svg className="w-8 h-8 text-navy-900 mx-auto mb-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
                <span className="text-navy-900 text-[9px] font-extrabold tracking-wider uppercase block">Official</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="text-center sm:text-left flex-1">
            <div className="flex items-center gap-3 justify-center sm:justify-start mb-2">
              <h3 className="text-xl font-extrabold font-serif text-white">
                Official Sports Partner
              </h3>
              <span className="hidden sm:inline-block px-2.5 py-0.5 bg-gold-400/15 border border-gold-400/30 text-gold-400 text-[10px] font-bold rounded-full uppercase tracking-wider">
                Active
              </span>
            </div>
            <p className="text-navy-300/80 text-sm leading-relaxed max-w-xl">
              Urban Rehab serves as the official medical and physiotherapy partner for <strong className="text-white">Turf Arena</strong> — providing on-ground sports injury management, athlete screening, performance optimization, and emergency physiotherapy support for all sporting events.
            </p>
          </div>

          {/* CTA */}
          <a
            href="#hero-form"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 border border-navy-600/60 text-white text-sm font-semibold rounded-xl hover:bg-white/15 hover:border-gold-400/40 transition-all"
          >
            Partner With Us
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
