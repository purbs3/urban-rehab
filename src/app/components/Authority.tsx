import { IconSoccer, IconHeart, IconGrad } from "./icons";
import { type ReactNode } from "react";
const authIcons: Record<string, ReactNode> = {
  soccer: <IconSoccer size={20} className="text-gold-500" />,
  heart: <IconHeart size={20} className="text-gold-500" />,
  grad: <IconGrad size={20} className="text-gold-500" />,
};

export default function Authority() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-navy-50/30 overflow-hidden relative">
      {/* Subtle background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-gold-400/[0.04] to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* ─── Left: Image Column ─── */}
          <div className="relative">
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-navy-900/15 border border-navy-200/40">
              <img
                src="https://images.pexels.com/photos/32254658/pexels-photo-32254658.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
                alt="Dr. Purab Sinha - Founder & CEO, NPRC Global"
                className="w-full h-[520px] object-cover object-top"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/20 to-transparent" />

              {/* Name plate */}
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <div className="flex items-end justify-between">
                  <div>
                    <h4 className="text-white font-extrabold font-serif text-2xl tracking-tight">
                      Dr. Purab Sinha
                    </h4>
                    <p className="text-gold-400 text-sm font-bold mt-0.5">
                      Founder &amp; CEO, NPRC Global
                    </p>
                  </div>
                  <div className="hidden sm:flex items-center gap-2">
                    <a href="#" className="w-9 h-9 bg-white/15 backdrop-blur-sm rounded-lg flex items-center justify-center text-white/80 hover:text-gold-400 hover:bg-white/20 transition-all" aria-label="LinkedIn">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge - bottom right */}
            <div className="absolute -bottom-5 -right-3 sm:right-6 bg-white rounded-2xl shadow-xl shadow-navy-900/10 p-4 border border-navy-100 animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center shadow-md shadow-gold-500/20">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <div>
                  <p className="text-navy-900 font-extrabold text-sm">Clinical Expert</p>
                  <p className="text-navy-400 text-[11px] font-medium">Neuro &amp; MSK Specialist</p>
                </div>
              </div>
            </div>

            {/* Small floating image - top left */}
            <div className="absolute -top-3 -left-3 sm:-left-5 w-28 h-28 rounded-2xl overflow-hidden shadow-lg border-[3px] border-white hidden sm:block animate-float" style={{ animationDelay: "1.5s" }}>
              <img
                src="https://images.pexels.com/photos/4506169/pexels-photo-4506169.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=300"
                alt="Physiotherapy session"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* ─── Right: Content ─── */}
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white text-navy-600 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-6 shadow-sm border border-navy-100">
              <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
              The Visionary
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-navy-900 mb-6 leading-[1.15]">
              Meet the Mind Behind{" "}
              <span className="text-gold-500">Urban Rehab</span>
            </h2>

            <p className="text-navy-500 leading-[1.8] mb-8 text-[15px]">
              Spearheaded by{" "}
              <strong className="text-navy-800">Dr. Purab Sinha</strong>, a leading clinical expert and the Founder &amp; CEO of NPRC Global, Urban Rehab is built on a foundation of{" "}
              <strong className="text-navy-800">clinical excellence</strong> and evidence-based protocols. With a laser focus on advanced neuro-rehab and MSK conditions, Dr. Sinha&apos;s vision is to make premium healthcare accessible to every patient in Bihar.
            </p>

            {/* ─── Achievement Cards ─── */}
            <div className="space-y-4 mb-8">
              {[
                {
                  icon: "soccer",
                  title: "Official Sports Partner — Turf Arena",
                  desc: "Providing medical and physiotherapy support at Turf Arena for athletes and sports enthusiasts across Bihar.",
                },
                {
                  icon: "heart",
                  title: "NPRC Foundation — Giving Back",
                  desc: "Committed to society through free community health camps and rural outreach programs across Bihar.",
                },
                {
                  icon: "grad",
                  title: "Clinical Training & Education",
                  desc: "Training the next generation of physiotherapy professionals with hands-on clinical mentorship.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 items-start p-4 bg-white rounded-xl border border-navy-100/80 hover:border-gold-300/50 hover:shadow-md transition-all"
                >
                  <div className="w-11 h-11 bg-gold-50 rounded-xl flex items-center justify-center shrink-0">
                    {authIcons[item.icon]}
                  </div>
                  <div>
                    <h4 className="text-navy-900 font-bold text-sm mb-0.5">{item.title}</h4>
                    <p className="text-navy-500 text-[13px] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#hero-form"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-navy-900 text-white font-bold text-sm rounded-xl hover:bg-navy-800 transition-all shadow-lg shadow-navy-900/20 hover:-translate-y-0.5 active:translate-y-0 group"
            >
              <svg className="w-4 h-4 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Learn More About Our Foundation
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
