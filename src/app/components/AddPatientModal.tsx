"use client";
import { useState } from "react";

export default function AddPatientModal({ isOpen, onClose, onPatientAdded }: { isOpen: boolean; onClose: () => void; onPatientAdded: () => void }) {
    // फॉर्म की स्टेट्स
    const [name, setName] = useState("");
    const [mobile, setMobile] = useState("");
    const [b2bPartner, setB2bPartner] = useState(""); // जैसे 'turf_arena'[cite: 1]
    const [plan, setPlan] = useState(""); // basic, pro, family[cite: 1]
    const [billingCycle, setBillingCycle] = useState("monthly");

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

    if (!isOpen) return null;

    // फॉर्म सबमिट होने पर चलने वाला फ़ंक्शन
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        try {
            // ─── यहाँ तुम्हारा Await Fetch वाला कोड काम करेगा ───
            const res = await fetch("/api/admin/patients", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    mobile,
                    b2bPartner: b2bPartner || null, // यदि एथलीट/कॉर्पोरेट पार्टनर है[cite: 1]
                    plan: plan || null,             // Urban Care+ सदस्यता[cite: 1]
                    billingCycle: plan ? billingCycle : null,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "मरीज को जोड़ने में कोई दिक्कत आई।");
            }

            // सफलता का मैसेज
            setMessage({ type: "success", text: "मरीज का प्रोफाइल और सब्सक्रिप्शन सफलतापूर्वक लाइव हो गया है!" });

            // फॉर्म रीसेट करें
            setName("");
            setMobile("");
            setB2bPartner("");
            setPlan("");

            // पैरेंट कंपोनेंट की लिस्ट अपडेट करने के लिए कॉल बैक
            if (onPatientAdded) onPatientAdded();

            // 2 सेकंड बाद मोडल बंद करें
            setTimeout(() => {
                setMessage(null);
                onClose();
            }, 2000);

        } catch (error: any) {
            setMessage({ type: "error", text: error.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            {/* बैकड्रॉप */}
            <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={onClose} />

            {/* मोडल बॉडी */}
            <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl modal-in max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-navy-400 hover:text-navy-900 font-bold">✕</button>

                <div className="mb-6">
                    <h3 className="text-navy-900 font-extrabold text-xl font-serif">Register New Patient</h3>
                    <p className="text-navy-400 text-xs">क्लिनिक या पार्टनर नेटवर्क के नए मरीज का रजिस्ट्रेशन करें</p>
                </div>

                {message && (
                    <div className={`p-4 rounded-xl text-xs font-semibold mb-4 border ${message.type === "success" ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-700"}`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* नाम */}
                    <div>
                        <label className="block text-navy-700 text-xs font-bold mb-1.5">Patient Name *</label>
                        <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="मरीज का नाम दर्ज करें" className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-500" />
                    </div>

                    {/* मोबाइल नंबर */}
                    <div>
                        <label className="block text-navy-700 text-xs font-bold mb-1.5">Mobile Number *</label>
                        <input type="tel" required value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-अंकीय मोबाइल नंबर" className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-500" />
                    </div>

                    {/* B2B सेग्रिगेसन ड्रॉपडाउन */}
                    <div>
                        <label className="block text-navy-700 text-xs font-bold mb-1.5">B2B Network Affiliate (Optional)</label>
                        <select value={b2bPartner} onChange={(e) => setB2bPartner(e.target.value)} className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-500 appearance-none">
                            <option value="">General Patient (No Corporate Link)</option>
                            <option value="turf_arena">Turf Arena (Bihar Athletes)</option>
                            <option value="corporate_wellness">Corporate Employee</option>
                        </select>
                    </div>

                    {/* अर्बन केयर+ मेंबरशिप प्लान */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-navy-700 text-xs font-bold mb-1.5">Assign Care+ Plan</label>
                            <select value={plan} onChange={(e) => setPlan(e.target.value)} className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-500 appearance-none">
                                <option value="">No Subscription Now</option>
                                <option value="basic">Care Basic</option>
                                <option value="pro">Care Pro</option>
                                <option value="family">Care Family</option>
                            </select>
                        </div>

                        {plan && (
                            <div>
                                <label className="block text-navy-700 text-xs font-bold mb-1.5">Billing Cycle</label>
                                <select value={billingCycle} onChange={(e) => setBillingCycle(e.target.value)} className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-500 appearance-none">
                                    <option value="monthly">Monthly / मासिक</option>
                                    <option value="yearly">Yearly / वार्षिक</option>
                                </select>
                            </div>
                        )}
                    </div>

                    {/* सबमिट बटन */}
                    <button type="submit" disabled={loading || mobile.length < 10} className="w-full py-3.5 mt-2 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-xs tracking-wider uppercase rounded-xl shadow-lg disabled:opacity-40 transition-all">
                        {loading ? "Registering Protocol..." : "Create Patient Profile"}
                    </button>
                </form>
            </div>
        </div>
    );
}