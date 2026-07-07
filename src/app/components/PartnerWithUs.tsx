"use client";
import { useState, type ReactNode } from "react";
import { IconBuilding, IconGym, IconStadium, IconClinic } from "./icons";

const pIcons: Record<string, ReactNode> = {
  building: <IconBuilding size={24} className="text-gold-500" />,
  gym: <IconGym size={24} className="text-gold-500" />,
  stadium: <IconStadium size={24} className="text-gold-500" />,
  clinic: <IconClinic size={24} className="text-gold-500" />
};

const partnerTypes = [
  {
    icon: "building",
    title: "Corporate Wellness",
    description: "On-site physiotherapy camps, ergonomic assessments, and employee wellness programs for your workforce.",
    benefits: ["Reduce sick leave by 40%", "On-site therapist placement", "Monthly wellness reports", "Custom corporate plans"],
  },
  {
    icon: "gym",
    title: "Gym & Fitness Centres",
    description: "Embed licensed physiotherapists in your gym for injury prevention, recovery zones, and member retention.",
    benefits: ["Injury prevention screenings", "Recovery zone setup", "Member rehab referrals", "Co-branded marketing"],
  },
  {
    icon: "stadium",
    title: "Sports Clubs & Academies",
    description: "End-to-end sports medicine support — from pre-season screening to match-day emergency physio.",
    benefits: ["Athlete screening protocols", "Match-day physio coverage", "Performance optimization", "Injury analytics dashboard"],
  },
  {
    icon: "clinic",
    title: "Hospitals & Clinics",
    description: "Seamless post-discharge rehabilitation pathways and specialized rehab unit management for healthcare facilities.",
    benefits: ["Patient referral pipeline", "Post-discharge rehab", "Specialized unit setup", "Clinical outcome tracking"],
  },
];

export default function PartnerWithUs() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    phone: "",
    email: "",
  });

  const handleOpenModal = (title: string) => {
    setSelectedPartner(title);
    setIsModalOpen(true);
    setStatus(null);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({ companyName: "", contactName: "", phone: "", email: "" });
    setStatus(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      // यहाँ तुम अपना असली API कॉल लगा सकते हो (/api/partner-inquiry)
      // अभी के लिए हम इसे सिमुलेट कर रहे हैं
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setStatus({ type: "success", msg: "आपका प्रपोज़ल रिक्वेस्ट भेज दिया गया है। हमारी टीम जल्द संपर्क करेगी।" });

      // 2 सेकंड बाद मोडल बंद कर दें
      setTimeout(() => {
        closeModal();
      }, 2000);
    } catch (err) {
      setStatus({ type: "error", msg: "कुछ गलत हो गया, कृपया पुनः प्रयास करें।" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="partner" className="py-20 lg:py-28 bg-navy-50/40 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none opacity-30" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(10,17,40,0.04) 1px, transparent 0)", backgroundSize: "32px 32px" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-14">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white text-navy-600 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5 shadow-sm border border-navy-100">
              <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
              B2B Partnerships
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-serif text-navy-900 mb-5 leading-tight">
              Partner with <span className="text-gold-500">Urban Rehab</span>
            </h2>
            <p className="text-navy-400 text-base sm:text-lg leading-relaxed">
              Bring premium physiotherapy and wellness solutions to your organization. We partner with corporates, gyms, sports clubs, and hospitals across Bihar.
            </p>
          </div>
          <div className="bg-white rounded-2xl border-2 border-navy-100/80 p-6 sm:p-8 shadow-sm">
            <div className="grid grid-cols-2 gap-5">
              {[
                { value: "25+", label: "Active Partners" },
                { value: "10K+", label: "Employees Covered" },
                { value: "40%", label: "Reduced Sick Leave" },
                { value: "₹0", label: "Setup Cost" },
              ].map((s) => (
                <div key={s.label} className="text-center p-3">
                  <div className="text-2xl font-extrabold text-gold-500 font-serif mb-1">{s.value}</div>
                  <div className="text-navy-400 text-[11px] font-medium uppercase tracking-wide">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Partner type cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {partnerTypes.map((p) => (
            <div key={p.title} className="group card-hover bg-white rounded-2xl border-2 border-navy-100/80 hover:border-gold-300/60 p-6 transition-all flex flex-col">
              {/* Icon */}
              <div className="w-14 h-14 bg-gold-50 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform border border-gold-200/40">
                {pIcons[p.icon]}
              </div>

              <h3 className="text-[16px] font-extrabold font-serif text-navy-900 mb-2 group-hover:text-gold-600 transition-colors">
                {p.title}
              </h3>

              <p className="text-navy-500 text-[13px] leading-relaxed mb-5 flex-1">
                {p.description}
              </p>

              {/* Benefits */}
              <div className="space-y-2 mb-5 pt-4 border-t border-navy-100/80">
                {p.benefits.map((b) => (
                  <div key={b} className="flex items-center gap-2 text-[12px] text-navy-600">
                    <svg className="w-3.5 h-3.5 text-gold-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {b}
                  </div>
                ))}
              </div>

              {/* Button updated to open modal */}
              <button
                onClick={() => handleOpenModal(p.title)}
                className="inline-flex items-center justify-center gap-2 w-full py-3 bg-navy-900 text-white text-sm font-bold rounded-xl hover:bg-navy-800 transition-all group/btn"
              >
                Get Proposal
                <svg className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Proposal Modal ─── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={closeModal} />

          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl modal-in">
            {/* Close Button */}
            <button onClick={closeModal} className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-navy-400 hover:text-navy-900 bg-navy-50 rounded-full transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            <div className="mb-6">
              <span className="text-gold-600 text-[10px] font-bold uppercase tracking-widest block mb-1">
                B2B Partnership
              </span>
              <h3 className="text-navy-900 font-extrabold text-2xl font-serif leading-tight">
                Request Proposal for <br /> <span className="text-gold-500">{selectedPartner}</span>
              </h3>
            </div>

            {status ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-100 flex items-center justify-center">
                  <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                </div>
                <h4 className="text-navy-900 font-extrabold text-lg font-serif mb-2">Request Sent!</h4>
                <p className="text-navy-500 text-sm">{status.msg}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-navy-700 text-xs font-bold mb-1.5">Company / Organization Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="e.g. Turf Arena Patna"
                    className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-navy-700 text-xs font-bold mb-1.5">Contact Person Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    placeholder="Your Full Name"
                    className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-500 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-navy-700 text-xs font-bold mb-1.5">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                      placeholder="10-digit number"
                      className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-navy-700 text-xs font-bold mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-500 transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading || formData.phone.length < 10}
                  className="w-full py-4 mt-2 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-sm uppercase tracking-wider rounded-xl shadow-lg disabled:opacity-50 transition-all flex justify-center items-center gap-2"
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
                    "Submit Proposal Request"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}