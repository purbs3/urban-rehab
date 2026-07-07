"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// डमी डेटा: तुम्हारे क्लिनिकल कोर्सेस और वेबिनार्स 
const courses = [
    {
        id: 1,
        title: "SCI Unlocked: Complete Protocol",
        category: "Masterclass",
        instructor: "Dr. Purab Sinha",
        role: "Founder & CEO, NPRC Global",
        duration: "4 Hours",
        level: "Advanced",
        price: "₹2,499",
        tag: "Best Seller",
        tagColor: "bg-gold-400 text-navy-900",
        image: "https://images.pexels.com/photos/7089288/pexels-photo-7089288.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
        videoId: "dQw4w9WgXcQ", // YouTube Video ID डालें
    },
    {
        id: 2,
        title: "Advanced Neuro-Rehabilitation & Stroke Care",
        category: "Masterclass",
        instructor: "Dr. Sunita Patel",
        role: "Senior Neuro-Physiotherapist",
        duration: "6 Hours",
        level: "Intermediate",
        price: "₹3,999",
        tag: "New",
        tagColor: "bg-emerald-500 text-white",
        image: "https://images.pexels.com/photos/4506169/pexels-photo-4506169.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
        videoId: "M7FIvfx5J10",
    },
    {
        id: 3,
        title: "Sports Injury Assessment & Return-to-Play",
        category: "Webinars",
        instructor: "Dr. Purab Sinha",
        role: "Sports Physio Lead",
        duration: "2 Hours",
        level: "Beginner",
        price: "Free",
        tag: "Free Access",
        tagColor: "bg-blue-500 text-white",
        image: "https://images.pexels.com/photos/6111588/pexels-photo-6111588.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
        videoId: "LXb3EKWsInQ",
    },
    {
        id: 4,
        title: "Geriatric Fall Prevention & Balance Training",
        category: "Case Studies",
        instructor: "Dr. Poonam Sharma",
        role: "Geriatric Specialist",
        duration: "1.5 Hours",
        level: "All Levels",
        price: "₹999",
        tag: "Popular",
        tagColor: "bg-purple-500 text-white",
        image: "https://images.pexels.com/photos/4506160/pexels-photo-4506160.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
        videoId: "dQw4w9WgXcQ",
    }
];

const categories = ["All", "Masterclass", "Webinars", "Case Studies"];

export default function AcademyPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [playingVideoId, setPlayingVideoId] = useState<number | null>(null);

    const filteredCourses = activeCategory === "All" ? courses : courses.filter((c) => c.category === activeCategory);

    return (
        <main className="min-h-screen bg-navy-50/30 font-sans">
            <Navbar />

            {/* ─── HEADER SECTION ─── */}
            <section className="pt-32 pb-16 bg-navy-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-gold-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-400/10 text-gold-400 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5 border border-gold-400/20">
                        Learn with NPRC Global
                    </span>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-serif text-white mb-6">
                        Urban Rehab <span className="text-gold-400">Academy</span>
                    </h1>
                    <p className="text-navy-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                        Elevate your clinical skills with our premium masterclasses, webinars, and evidence-based case studies curated by top physiotherapy experts.
                    </p>
                </div>
            </section>

            {/* ─── CONTENT SECTION ─── */}
            <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Category Filters */}
                <div className="flex items-center justify-center gap-3 mb-12 overflow-x-auto pb-2 scrollbar-hide">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => {
                                setActiveCategory(cat);
                                setPlayingVideoId(null); // फ़िल्टर बदलने पर प्ले हो रहे वीडियो को रोकें
                            }}
                            className={`px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${activeCategory === cat
                                    ? "bg-navy-900 text-white shadow-lg"
                                    : "bg-white text-navy-600 hover:bg-navy-50 border border-navy-200"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Video Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCourses.map((course) => (
                        <div key={course.id} className="bg-white rounded-3xl border border-navy-100 shadow-xl overflow-hidden group flex flex-col hover:-translate-y-1 transition-transform duration-300">

                            {/* ─── VIDEO / THUMBNAIL AREA ─── */}
                            <div className="relative aspect-video bg-navy-900 overflow-hidden shrink-0">
                                {playingVideoId === course.id ? (
                                    // Iframe Player
                                    <iframe
                                        src={`https://www.youtube.com/embed/${course.videoId}?autoplay=1&modestbranding=1&rel=0`}
                                        title={course.title}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        className="w-full h-full border-0"
                                    ></iframe>
                                ) : (
                                    // Thumbnail + Play Button
                                    <>
                                        <img src={course.image} alt={course.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent pointer-events-none" />

                                        {/* Tags */}
                                        <div className="absolute top-4 left-4 z-10">
                                            <span className={`px-3 py-1 ${course.tagColor} text-[10px] font-extrabold rounded-lg uppercase tracking-wider shadow-md`}>
                                                {course.tag}
                                            </span>
                                        </div>

                                        {/* Play Button Overlay */}
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <button
                                                onClick={() => setPlayingVideoId(course.id)}
                                                className="w-14 h-14 bg-white/20 backdrop-blur-md border-2 border-white/50 rounded-full flex items-center justify-center hover:bg-gold-400 hover:border-gold-400 hover:scale-110 transition-all shadow-lg"
                                            >
                                                <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* ─── COURSE INFO ─── */}
                            <div className="p-6 flex-1 flex flex-col">
                                <span className="text-gold-500 text-[10px] font-extrabold uppercase tracking-widest mb-2 block">
                                    {course.category}
                                </span>
                                <h3 className="text-lg font-extrabold text-navy-900 font-serif mb-3 leading-snug">
                                    {course.title}
                                </h3>

                                <div className="flex items-center gap-4 text-xs text-navy-500 mb-5 font-semibold">
                                    <span className="flex items-center gap-1.5">
                                        <svg className="w-4 h-4 text-navy-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        {course.duration}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <svg className="w-4 h-4 text-navy-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                        {course.level}
                                    </span>
                                </div>

                                <div className="flex items-center gap-3 pt-4 border-t border-navy-100 mt-auto mb-5">
                                    <div className="w-10 h-10 rounded-full bg-navy-50 text-navy-900 font-bold flex items-center justify-center font-serif border border-navy-200">
                                        {course.instructor[4]} {/* 'Dr. ' के बाद का पहला अक्षर */}
                                    </div>
                                    <div>
                                        <p className="text-navy-900 text-sm font-bold">{course.instructor}</p>
                                        <p className="text-navy-400 text-[10px]">{course.role}</p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-2xl font-black text-navy-900 font-serif">{course.price}</span>
                                    <button className="px-5 py-2.5 bg-navy-900 text-white text-xs font-bold rounded-xl hover:bg-gold-500 transition-colors">
                                        Enroll Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </main>
    );
}