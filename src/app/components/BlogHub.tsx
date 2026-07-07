"use client";
import { useState } from "react";

const categories = ["All", "Neuro-Rehab", "Sports Medicine", "MSK", "Foundation News"];

const articles = [
    {
        id: 1,
        title: "Understanding Neuroplasticity in Post-Stroke Rehabilitation",
        category: "Neuro-Rehab",
        readTime: "5 min read",
        date: "July 2, 2026",
        author: "Dr. Purab Sinha",
        role: "Founder & CEO, NPRC Global",
        excerpt: "Discover how advanced task-specific training protocols stimulate brain remodeling and accelerate motor recovery after an ischemic stroke.",
        image: "https://images.pexels.com/photos/7089288/pexels-photo-7089288.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
        ctaLink: "#packages",
        ctaText: "Explore Neuro Recovery Packages"
    },
    {
        id: 2,
        title: "ACL Return-to-Play Timelines: An Evidence-Based Guide",
        category: "Sports Medicine",
        readTime: "4 min read",
        date: "June 28, 2026",
        author: "Clinical Sports Lead",
        role: "Urban Rehab Patna",
        excerpt: "Moving beyond strict time-based clearance to functional and criteria-driven screening for safe athletic return after ligament injuries.",
        image: "https://images.pexels.com/photos/6111588/pexels-photo-6111588.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
        ctaLink: "#hero-form",
        ctaText: "Book Athlete Screening Slot"
    }
];

export default function BlogHub() {
    const [activeTab, setActiveTab] = useState("All");
    const [selectedArticle, setSelectedArticle] = useState<typeof articles[0] | null>(null);

    const filtered = activeTab === "All" ? articles : articles.filter(a => a.category === activeTab);

    return (
        <>
            <section id="blog-hub" className="py-20 lg:py-28 bg-navy-50/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 max-w-3xl mx-auto">
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white text-navy-600 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5 border border-navy-100">
                            <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" /> Clinical Insights
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-serif text-navy-900 mb-4">
                            Clinical <span className="text-gold-500">Authority</span> Blog
                        </h2>
                        <p className="text-navy-400 text-sm sm:text-base">Evidence-based studies, recovery guides, and rural healthcare initiatives from our clinical team.</p>
                    </div>

                    {/* Categories Tab */}
                    <div className="flex gap-2 mb-10 overflow-x-auto pb-2 justify-start sm:justify-center scrollbar-hide">
                        {categories.map((cat) => (
                            <button key={cat} onClick={() => setActiveTab(cat)} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${activeTab === cat ? "bg-navy-900 text-white shadow-md" : "bg-white text-navy-500 border border-navy-100 hover:bg-navy-50"}`}>
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Grid Layout */}
                    <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
                        {filtered.map((article) => (
                            <div key={article.id} onClick={() => setSelectedArticle(article)} className="group bg-white rounded-3xl border border-navy-100 overflow-hidden shadow-sm hover:shadow-xl card-hover cursor-pointer transition-all flex flex-col">
                                <div className="aspect-[16/10] overflow-hidden bg-navy-100 relative">
                                    <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <span className="absolute top-4 left-4 px-2.5 py-1 bg-navy-900 text-gold-400 text-[10px] font-extrabold rounded-md uppercase tracking-wider">{article.category}</span>

                                    {/* Hover Quick Read Overlay */}
                                    <div className="absolute inset-0 bg-navy-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <span className="px-4 py-2 bg-white text-navy-900 text-xs font-bold rounded-lg shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                            Read Article
                                        </span>
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex items-center gap-3 text-[11px] text-navy-400 mb-3">
                                        <span>{article.readTime}</span>
                                        <span>•</span>
                                        <span>{article.date}</span>
                                    </div>
                                    <h3 className="text-xl font-extrabold font-serif text-navy-900 mb-3 leading-snug group-hover:text-gold-500 transition-colors">{article.title}</h3>
                                    <p className="text-navy-500 text-xs leading-relaxed line-clamp-2 mb-4">{article.excerpt}</p>
                                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 mt-auto group-hover:text-gold-500 transition-colors">Read Article →</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── Article Modal Popup ─── */}
            {selectedArticle && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                    {/* Backdrop Overlay */}
                    <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm transition-opacity" onClick={() => setSelectedArticle(null)}></div>

                    {/* Modal Content */}
                    <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl flex flex-col max-h-[90vh] modal-in overflow-hidden">

                        {/* Modal Header with Close Button */}
                        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-navy-100 bg-white z-10 shrink-0">
                            <span className="px-3 py-1 bg-gold-50 text-gold-600 text-xs font-bold uppercase rounded-md tracking-wider">
                                {selectedArticle.category}
                            </span>
                            <button
                                onClick={() => setSelectedArticle(null)}
                                className="w-8 h-8 flex items-center justify-center rounded-full bg-navy-50 hover:bg-navy-100 text-navy-600 transition-colors"
                                aria-label="Close article"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>

                        {/* Scrollable Article Area */}
                        <div className="overflow-y-auto p-6 sm:p-10 custom-scrollbar">
                            <div className="grid lg:grid-cols-12 gap-10 items-start">

                                {/* Left: Article Content */}
                                <article className="lg:col-span-8 prose max-w-none">
                                    <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-navy-900 mb-6 leading-tight">
                                        {selectedArticle.title}
                                    </h1>
                                    <div className="flex flex-wrap items-center gap-4 text-xs text-navy-400 mb-8 border-b border-navy-100 pb-4">
                                        <span className="flex items-center gap-2">
                                            <div className="w-6 h-6 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center text-[10px] text-white font-bold">{selectedArticle.author[0]}</div>
                                            By <strong className="text-navy-700">{selectedArticle.author}</strong>
                                        </span>
                                        <span>•</span>
                                        <span>{selectedArticle.date}</span>
                                        <span>•</span>
                                        <span className="bg-navy-50 px-2 py-0.5 rounded text-navy-600 font-semibold">{selectedArticle.readTime}</span>
                                    </div>

                                    <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-auto max-h-[350px] object-cover rounded-2xl mb-8 shadow-sm" />

                                    <div className="text-navy-800 text-sm sm:text-base leading-relaxed space-y-6 font-sans">
                                        <p className="font-semibold text-navy-900 text-lg leading-snug">{selectedArticle.excerpt}</p>
                                        <p>Physiotherapy in specialized rehabilitation requires rigid clinical evidence. At Urban Rehab, our protocols are driven by neuroplasticity outcomes and advanced musculoskeletal manual therapies, ensuring our patients in Bihar get premium care matching international standards.</p>
                                        <p>Early intervention, specifically within the first 3 months, has shown to exponentially improve functional independence measures (FIM). We utilize task-specific training, mirror therapy, and constraint-induced movement therapy (CIMT) to optimize recovery.</p>
                                    </div>

                                    {/* Author Bio Box */}
                                    <div className="mt-12 p-5 bg-navy-50 border border-navy-100 rounded-2xl flex items-center gap-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center font-serif text-white font-bold shrink-0">{selectedArticle.author[0]}</div>
                                        <div>
                                            <h4 className="text-navy-900 font-bold text-sm">{selectedArticle.author}</h4>
                                            <p className="text-navy-500 text-xs mt-0.5">{selectedArticle.role}</p>
                                        </div>
                                    </div>
                                </article>

                                {/* Right: Sticky Sidebar CTA */}
                                <aside className="lg:col-span-4 lg:sticky lg:top-0 bg-gradient-to-b from-navy-900 to-navy-950 p-6 rounded-3xl border border-gold-400/15 shadow-xl">
                                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-4 border border-white/10">
                                        <svg className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                    </div>
                                    <h3 className="text-white font-extrabold font-serif text-xl mb-3">Accelerate Your Recovery</h3>
                                    <p className="text-navy-300 text-xs leading-relaxed mb-6">Connect with Dr. Purab Sinha's elite clinical team for specialized physical therapy today.</p>
                                    <a href={selectedArticle.ctaLink} onClick={() => setSelectedArticle(null)} className="flex items-center justify-center gap-2 w-full py-3.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-xs rounded-xl uppercase tracking-wider shadow-lg hover:from-gold-400 hover:to-gold-300 transition-all">
                                        {selectedArticle.ctaText}
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                                    </a>
                                </aside>

                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}