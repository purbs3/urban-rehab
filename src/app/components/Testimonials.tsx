"use client";

import { useState } from "react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    age: 52,
    condition: "Stroke Recovery",
    duration: "3 Months",
    quote: "After my stroke, I couldn't move my right arm. Dr. Sinha's team at Urban Rehab gave me hope. Within 3 months, I regained 80% of my mobility. Their neuro-rehab protocols are truly world-class.",
    rating: 5,
    image: "https://images.pexels.com/photos/13538710/pexels-photo-13538710.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1", // Placeholder video URL
    tag: "Neuro Rehab",
  },
  {
    name: "Priya Sharma",
    age: 28,
    condition: "ACL Surgery Recovery",
    duration: "6 Weeks",
    quote: "As a state-level athlete, my career was on the line after ACL surgery. The Athlete Comeback Plan got me back on the field faster than I imagined. The cryotherapy sessions were game-changing.",
    rating: 5,
    image: "https://images.pexels.com/photos/6111588/pexels-photo-6111588.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1", // Placeholder video URL
    tag: "Sports Rehab",
  },
  {
    name: "Sunita Devi",
    age: 67,
    condition: "Knee Replacement",
    duration: "4 Weeks",
    quote: "Home physiotherapy after my knee replacement was the best decision. The therapist came every day, was extremely professional, and now I can walk independently. My family is so relieved.",
    rating: 5,
    image: "https://images.pexels.com/photos/4506160/pexels-photo-4506160.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1", // Placeholder video URL
    tag: "Post-Op Care",
  },
];

export default function Testimonials() {
  const [activeVideo, setActiveVideo] = useState<number | null>(null);

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-navy-50/60 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ─── Header ─── */}
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-navy-50 text-navy-600 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5 border border-navy-100">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            Patient Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-serif text-navy-900 mb-5 leading-tight">
            Real Patients. <span className="text-gold-500">Real Recovery.</span>
          </h2>
          <p className="text-navy-400 text-base sm:text-lg leading-relaxed">
            Don&apos;t take our word for it — hear directly from the patients whose lives we&apos;ve transformed.
          </p>
        </div>

        {/* ─── Video Testimonial Grid ─── */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, idx) => (
            <div key={t.name} className="group card-hover bg-white rounded-2xl border-2 border-navy-100/80 hover:border-gold-300/60 overflow-hidden transition-all shadow-sm hover:shadow-xl">

              {/* Video Thumbnail */}
              <div
                className="relative aspect-video bg-navy-900 overflow-hidden cursor-pointer"
                onClick={() => setActiveVideo(idx)}
              >
                <img
                  src={t.image}
                  alt={`${t.name} - ${t.condition} recovery`}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/30 to-navy-900/10" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center transition-all bg-white/20 backdrop-blur-sm border-2 border-white/40 play-pulse group-hover:bg-gold-400 group-hover:border-gold-400">
                    <svg className="w-6 h-6 text-white group-hover:text-navy-900 transition-colors ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                {/* Tag */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 bg-gold-400/90 text-navy-900 text-[10px] font-extrabold rounded-md uppercase tracking-wide">
                    {t.tag}
                  </span>
                </div>

                {/* Duration */}
                <div className="absolute bottom-3 right-3">
                  <span className="px-2 py-0.5 bg-navy-900/70 backdrop-blur-sm text-white text-[10px] font-bold rounded-md">
                    {t.duration}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Stars */}
                <div className="flex items-center gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-gold-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-navy-600 text-[13px] leading-relaxed mb-4 line-clamp-4">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Person */}
                <div className="flex items-center gap-3 pt-4 border-t border-navy-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-900 font-bold text-sm font-serif shrink-0">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-navy-900 font-bold text-sm">{t.name}</p>
                    <p className="text-navy-400 text-xs">{t.condition} · Age {t.age}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ─── Bottom stats bar ─── */}
        <div className="mt-14 bg-navy-900 rounded-2xl p-8 sm:p-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { value: "97%", label: "Patient Satisfaction" },
            { value: "5,000+", label: "Lives Restored" },
            { value: "4.9", label: "Google Rating", star: true },
            { value: "80%", label: "Refer a Friend" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="flex items-baseline justify-center gap-1 mb-1">
                <span className="text-2xl sm:text-3xl font-extrabold text-gold-400 font-serif">{s.value}</span>
                {s.star && (
                  <svg className="w-5 h-5 text-gold-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                )}
              </div>
              <div className="text-navy-300/70 text-xs font-medium tracking-wide uppercase">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Video Modal ─── */}
      {activeVideo !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-navy-950/90 backdrop-blur-sm transition-opacity"
            onClick={() => setActiveVideo(null)}
          />

          {/* Modal Content */}
          <div
            className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden modal-in z-10 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/40 hover:bg-black/70 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Video Player */}
            <div className="relative aspect-video w-full bg-black flex-shrink-0">
              <iframe
                src={testimonials[activeVideo].videoUrl}
                title={`${testimonials[activeVideo].name}'s Testimonial Video`}
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            {/* Testimonial Details */}
            <div className="p-6 sm:p-8 bg-white flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-1 bg-gold-50 text-gold-600 text-[10px] font-extrabold rounded-md uppercase tracking-wide">
                    {testimonials[activeVideo].tag}
                  </span>
                  <span className="text-xs font-bold text-navy-400">
                    {testimonials[activeVideo].duration}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold font-serif text-navy-900 mb-2">
                  {testimonials[activeVideo].name}'s Recovery Journey
                </h3>
                <p className="text-navy-600 text-sm leading-relaxed max-w-2xl">
                  &ldquo;{testimonials[activeVideo].quote}&rdquo;
                </p>
              </div>

              <div className="shrink-0 text-left sm:text-right">
                <a
                  href="#hero-form"
                  onClick={() => setActiveVideo(null)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-navy-900 text-white font-bold text-sm rounded-xl hover:bg-gold-500 transition-all shadow-lg"
                >
                  Start Your Recovery
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}