import { IconHome, IconClinic, IconVideo } from "./icons";
import { type ReactNode } from "react";

const pillars: { icon: ReactNode; title: string; subtitle: string; description: string; action: string; startingPrice: string; priceLabel: string; features: string[]; gradient: string; border: string; iconBg: string; accentColor: string; featured?: boolean }[] = [
  {
    icon: <IconHome size={28} className="text-blue-600" />,
    title: "Urban HomeCare",
    subtitle: "At Your Doorstep",
    description: "Premium physiotherapy brought to your doorstep. Ideal for post-op recovery, neuro-rehab, and elderly patients who prefer comfort of home.",
    action: "Explore Home Packages",
    startingPrice: "₹999",
    priceLabel: "per session",
    features: ["Certified Senior Therapists", "Full Portable Equipment", "Flexible Scheduling", "Progress Reports"],
    gradient: "from-blue-600/10 via-blue-500/5 to-transparent",
    border: "border-blue-300/50 hover:border-blue-400",
    iconBg: "bg-gradient-to-br from-blue-50 to-blue-100",
    accentColor: "text-blue-500",
  },
  {
    icon: <IconClinic size={28} className="text-gold-600" />,
    title: "Urban Clinic",
    subtitle: "State-of-the-Art Facility",
    description: "Visit our advanced rehab facility in Patna equipped with cutting-edge modalities, dedicated recovery zones, and expert clinical supervisors.",
    action: "Book Clinic Slot",
    startingPrice: "₹799",
    priceLabel: "per session",
    features: ["Advanced Modalities", "Expert Supervision", "Recovery Tracking Dashboard", "Hydrotherapy Access"],
    gradient: "from-gold-400/10 via-gold-300/5 to-transparent",
    border: "border-gold-300/60 hover:border-gold-400",
    iconBg: "bg-gradient-to-br from-gold-50 to-gold-100",
    accentColor: "text-gold-500",
    featured: true,
  },
  {
    icon: <IconVideo size={28} className="text-emerald-600" />,
    title: "Urban TeleRehab",
    subtitle: "Instant Video Access",
    description: "Get instant expert guidance, exercise protocols, and follow-up care over a secure, HIPAA-friendly video call from anywhere.",
    action: "Start Video Consult",
    startingPrice: "₹499",
    priceLabel: "per session",
    features: ["Instant Expert Access", "Digital Exercise Charts", "Screen-Share Demos", "Follow-up Support"],
    gradient: "from-emerald-600/10 via-emerald-500/5 to-transparent",
    border: "border-emerald-300/50 hover:border-emerald-400",
    iconBg: "bg-gradient-to-br from-emerald-50 to-emerald-100",
    accentColor: "text-emerald-500",
  },
];

export default function BookingEngine() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-navy-50 text-navy-600 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5">
            <span className="w-1.5 h-1.5 bg-navy-400 rounded-full" />
            Three Ways to Recover
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-serif text-navy-900 mb-5 leading-tight">
            How Would You Like to <span className="text-gold-500">Recover Today?</span>
          </h2>
          <p className="text-navy-400 text-base sm:text-lg leading-relaxed">Choose the recovery mode that fits your lifestyle. Every option delivers the same gold-standard clinical excellence.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((p) => (
            <div key={p.title} className={`group relative card-hover rounded-2xl border-2 ${p.border} bg-gradient-to-b ${p.gradient} p-7 sm:p-8 flex flex-col transition-all ${p.featured ? "ring-2 ring-gold-400/40 shadow-xl shadow-gold-500/[0.08] md:-mt-3 md:pb-10" : ""}`}>
              {p.featured && (<div className="absolute -top-3 left-1/2 -translate-x-1/2 px-5 py-1 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 text-[10px] font-extrabold rounded-full uppercase tracking-[0.15em] shadow-lg shadow-gold-500/20">Most Popular</div>)}
              <div className={`w-16 h-16 ${p.iconBg} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-105 transition-transform`}>{p.icon}</div>
              <h3 className="text-xl font-extrabold font-serif text-navy-900 mb-1">{p.title}</h3>
              <p className={`text-xs font-bold tracking-wide uppercase mb-4 ${p.accentColor}`}>{p.subtitle}</p>
              <p className="text-navy-500 text-[13px] leading-relaxed mb-5 flex-1">{p.description}</p>
              <div className="flex items-baseline gap-2 mb-5 pb-5 border-b border-navy-100/80">
                <span className="text-2xl font-extrabold text-navy-900 font-serif">{p.startingPrice}</span>
                <span className="text-navy-400 text-xs">/ {p.priceLabel}</span>
              </div>
              <div className="space-y-2.5 mb-7">
                {p.features.map((f) => (
                  <div key={f} className="flex items-center gap-2.5 text-[13px] text-navy-600">
                    <svg className="w-4 h-4 text-gold-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    {f}
                  </div>
                ))}
              </div>
              <a href="#hero-form" className={`inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm transition-all group/btn ${p.featured ? "bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 hover:from-gold-400 hover:to-gold-300 shadow-lg shadow-gold-500/20" : "bg-navy-900 text-white hover:bg-navy-800 shadow-lg shadow-navy-900/15"}`}>
                {p.action}
                <svg className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
