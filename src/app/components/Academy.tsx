"use client";

import { useState } from "react";

const categories = ["All", "Webinars", "Masterclass", "Case Studies"];

const courses = [
  {
    title: "Advanced Neuro-Rehab: Stroke Recovery Protocols",
    category: "Masterclass",
    instructor: "Dr. Purab Sinha",
    role: "CEO, NPRC Global",
    duration: "6 Hours",
    modules: 12,
    level: "Advanced",
    price: "₹2,499",
    originalPrice: "₹4,999",
    tag: "Best Seller",
    tagColor: "bg-gold-400 text-navy-900",
    description: "Deep dive into evidence-based stroke rehabilitation techniques, neuroplasticity-driven protocols, and functional recovery strategies.",
    topics: ["Motor Recovery Pathways", "Constraint-Induced Movement", "Task-Specific Training", "Outcome Measures"],
    image: "https://images.pexels.com/photos/7089288/pexels-photo-7089288.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
  },
  {
    title: "Sports Injury Assessment & Return-to-Play",
    category: "Webinars",
    instructor: "Dr. Purab Sinha",
    role: "Sports Physio Lead",
    duration: "2 Hours",
    modules: 4,
    level: "Intermediate",
    price: "Free",
    originalPrice: null,
    tag: "Free Access",
    tagColor: "bg-emerald-500 text-white",
    description: "Learn systematic approaches to sports injury assessment, ACL rehab timelines, and evidence-based return-to-play criteria.",
    topics: ["ACL Assessment Protocol", "Functional Movement Screen", "Risk Stratification", "RTP Decision Trees"],
    image: "https://images.pexels.com/photos/6111588/pexels-photo-6111588.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
  },
  {
    title: "MSK Ultrasound for Physiotherapists",
    category: "Masterclass",
    instructor: "Guest Faculty",
    role: "NPRC Academy",
    duration: "8 Hours",
    modules: 16,
    level: "Advanced",
    price: "₹3,999",
    originalPrice: "₹7,999",
    tag: "New",
    tagColor: "bg-blue-500 text-white",
    description: "Hands-on masterclass covering diagnostic ultrasound applications in musculoskeletal assessment for physiotherapy practitioners.",
    topics: ["Shoulder Imaging", "Knee Pathology", "Guided Injections", "Clinical Correlation"],
    image: "https://images.pexels.com/photos/7089024/pexels-photo-7089024.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
  },
  {
    title: "Geriatric Fall Prevention: A Case Study Approach",
    category: "Case Studies",
    instructor: "Dr. Purab Sinha",
    role: "Clinical Director",
    duration: "1.5 Hours",
    modules: 3,
    level: "Beginner",
    price: "Free",
    originalPrice: null,
    tag: "Popular",
    tagColor: "bg-purple-500 text-white",
    description: "Real-world case studies on geriatric fall prevention strategies, balance assessment tools, and home safety interventions.",
    topics: ["Berg Balance Scale", "Tinetti Assessment", "Home Modification", "Exercise Prescription"],
    image: "https://images.pexels.com/photos/4506160/pexels-photo-4506160.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
  },
];

export default function Academy() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState<typeof courses[0] | null>(null);

  const filtered = activeCategory === "All" ? courses : courses.filter((c) => c.category === activeCategory);

  return (
    <section id="academy" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-navy-50/80 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-gold-50/60 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-navy-50 text-navy-600 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5 border border-navy-100">
              <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
              Urban Rehab Academy
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-serif text-navy-900 mb-4 leading-tight">
              Learn from the <span className="text-gold-500">Best Clinicians</span>
            </h2>
            <p className="text-navy-400 text-base sm:text-lg leading-relaxed">
              Clinical webinars, masterclasses, and case studies by leading physiotherapy experts. Upskill or understand your condition better.
            </p>
          </div>
          <a href="/academy" className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-navy-900 text-white font-bold text-sm rounded-xl hover:bg-navy-800 transition-all shadow-lg shadow-navy-900/15 group">
            View All Courses
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        {/* Category filters */}
        <div className="flex items-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${activeCategory === cat
                  ? "bg-navy-900 text-white shadow-lg shadow-navy-900/15"
                  : "bg-navy-50 text-navy-500 hover:bg-navy-100 border border-navy-100"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Course cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((course) => (
            <div
              key={course.title}
              onClick={() => setSelectedCourse(course)}
              className="group card-hover bg-white rounded-2xl border-2 border-navy-100/80 hover:border-gold-300/60 overflow-hidden transition-all cursor-pointer flex flex-col"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] bg-navy-100 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />

                {/* Tag */}
                <div className="absolute top-3 left-3">
                  <span className={`px-2.5 py-1 ${course.tagColor} text-[10px] font-extrabold rounded-md uppercase tracking-wide`}>
                    {course.tag}
                  </span>
                </div>

                {/* Level */}
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-0.5 bg-navy-900/70 backdrop-blur-sm text-white text-[10px] font-bold rounded-md">
                    {course.level}
                  </span>
                </div>

                {/* Play icon */}
                <div className="absolute bottom-3 right-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:bg-gold-400 group-hover:border-gold-400 transition-all">
                    <svg className="w-4 h-4 text-white group-hover:text-navy-900 ml-0.5 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[10px] font-bold text-gold-600 uppercase tracking-[0.15em] mb-2 block">{course.category}</span>

                <h3 className="text-[15px] font-extrabold font-serif text-navy-900 mb-3 leading-snug group-hover:text-gold-600 transition-colors line-clamp-2">
                  {course.title}
                </h3>

                <div className="flex items-center gap-3 text-[11px] text-navy-400 mb-4">
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                    {course.modules} modules
                  </span>
                </div>

                <div className="flex items-center gap-2.5 mb-4 pb-4 border-b border-navy-100/80">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-900 font-bold text-[11px] font-serif shrink-0">
                    {course.instructor[0]}
                  </div>
                  <div>
                    <p className="text-navy-800 font-bold text-[12px]">{course.instructor}</p>
                    <p className="text-navy-400 text-[10px]">{course.role}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <div className="flex items-baseline gap-2">
                    <span className={`text-lg font-extrabold font-serif ${course.price === "Free" ? "text-emerald-600" : "text-navy-900"}`}>
                      {course.price}
                    </span>
                    {course.originalPrice && (
                      <span className="text-navy-400 line-through text-xs">{course.originalPrice}</span>
                    )}
                  </div>
                  <button className="px-3.5 py-2 bg-navy-900 text-white text-[11px] font-bold rounded-lg hover:bg-navy-800 transition-all pointer-events-none">
                    {course.price === "Free" ? "Enroll Free" : "Enroll Now"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Course Details Modal ─── */}
      {selectedCourse && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={() => setSelectedCourse(null)} />

          <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden modal-in z-10 flex flex-col md:flex-row max-h-[90vh]">
            <button
              onClick={() => setSelectedCourse(null)}
              className="absolute top-4 right-4 z-20 w-8 h-8 bg-white/80 md:bg-navy-50 rounded-full flex items-center justify-center text-navy-900 hover:bg-navy-200 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            {/* Image & Key Info Side */}
            <div className="w-full md:w-2/5 bg-navy-50 relative flex flex-col">
              <div className="aspect-video md:aspect-square relative overflow-hidden shrink-0">
                <img src={selectedCourse.image} alt={selectedCourse.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />

                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1.5 ${selectedCourse.tagColor} text-xs font-extrabold rounded-lg uppercase tracking-wide shadow-md`}>
                    {selectedCourse.tag}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-md text-[10px] font-bold uppercase tracking-wider border border-white/30">
                    {selectedCourse.level}
                  </span>
                </div>
              </div>

              <div className="p-6 bg-navy-900 text-white flex-1 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-900 font-bold text-lg font-serif shrink-0">
                    {selectedCourse.instructor[0]}
                  </div>
                  <div>
                    <p className="font-bold text-sm">{selectedCourse.instructor}</p>
                    <p className="text-navy-300 text-xs">{selectedCourse.role}</p>
                  </div>
                </div>

                <div className="space-y-3 border-t border-navy-700 pt-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-navy-400">Duration</span>
                    <span className="font-bold text-white">{selectedCourse.duration}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-navy-400">Modules</span>
                    <span className="font-bold text-white">{selectedCourse.modules} Total</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-navy-400">Certificate</span>
                    <span className="font-bold text-emerald-400">Yes, Included</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className="w-full md:w-3/5 p-6 sm:p-8 flex flex-col bg-white overflow-y-auto">
              <span className="text-xs font-bold text-gold-600 uppercase tracking-widest mb-2 block">
                {selectedCourse.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-serif text-navy-900 mb-4 leading-tight">
                {selectedCourse.title}
              </h3>

              <p className="text-navy-600 text-sm mb-6 leading-relaxed">
                {selectedCourse.description}
              </p>

              <div className="mb-8">
                <h4 className="font-bold text-navy-900 mb-3 text-sm flex items-center gap-2">
                  <svg className="w-4 h-4 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                  What you will learn
                </h4>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {selectedCourse.topics.map((topic, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-navy-700 bg-navy-50/50 p-2.5 rounded-lg border border-navy-100">
                      <svg className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-6 border-t border-navy-100">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-baseline gap-2">
                    <span className={`text-3xl font-black font-serif ${selectedCourse.price === "Free" ? "text-emerald-600" : "text-navy-900"}`}>
                      {selectedCourse.price}
                    </span>
                    {selectedCourse.originalPrice && (
                      <span className="text-navy-400 line-through text-base">{selectedCourse.originalPrice}</span>
                    )}
                  </div>
                  <button className="py-3.5 px-8 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-gold-500/20 hover:from-gold-400 hover:to-gold-300 transition-all flex items-center justify-center gap-2">
                    {selectedCourse.price === "Free" ? "Start Learning Free" : "Enroll Now"}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}