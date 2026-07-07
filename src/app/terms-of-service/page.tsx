"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function TermsOfService() {
    const lastUpdated = "July 5, 2026";

    return (
        <main className="bg-navy-50/30 min-h-screen">
            <Navbar />

            {/* ─── HEADER BANNER ─── */}
            <section className="pt-32 pb-16 bg-navy-950 relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-b from-gold-400/[0.05] to-transparent rounded-full blur-3xl" />
                </div>
                <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-400/10 border border-gold-400/30 text-gold-400 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5">
                        Legal Information
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-white mb-6">
                        Terms of <span className="text-gold-gradient">Service</span>
                    </h1>
                    <p className="text-navy-300 text-sm">
                        Last Updated: {lastUpdated}
                    </p>
                </div>
            </section>

            {/* ─── CONTENT SECTION ─── */}
            <section className="py-16 lg:py-24">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-3xl border border-navy-100 shadow-xl p-8 sm:p-12 prose prose-navy max-w-none">

                        <p className="text-navy-600 text-sm leading-relaxed mb-8">
                            Welcome to Urban Rehab, a premium physiotherapy and advanced rehabilitation platform operated by <strong>NPRC Global</strong>. By accessing our website, using our AI Symptom Checker, booking Home/Clinic visits, or subscribing to Urban Care+, you agree to be bound by these Terms of Service.
                        </p>

                        <h3 className="text-navy-900 font-extrabold font-serif text-xl mt-8 mb-4 border-b border-navy-100 pb-2">
                            1. Medical Disclaimer (Not an Emergency Service)
                        </h3>
                        <ul className="text-navy-600 text-sm leading-relaxed space-y-2 list-disc pl-5">
                            <li>The content provided on the Urban Rehab platform, including the AI Symptom Checker and Blog, is for informational purposes only.</li>
                            <li>It is <strong>NOT</strong> a substitute for professional medical advice, diagnosis, or treatment.</li>
                            <li>If you are experiencing a medical emergency (e.g., sudden severe chest pain, active stroke symptoms), please call emergency services immediately or visit the nearest hospital in Patna.</li>
                        </ul>

                        <h3 className="text-navy-900 font-extrabold font-serif text-xl mt-8 mb-4 border-b border-navy-100 pb-2">
                            2. Urban Care+ Subscriptions & Billing
                        </h3>
                        <ul className="text-navy-600 text-sm leading-relaxed space-y-2 list-disc pl-5">
                            <li><strong>Billing Cycle:</strong> Subscriptions are billed on a recurring monthly or yearly basis, depending on the plan selected at checkout.</li>
                            <li><strong>Cancellations:</strong> You may cancel your subscription at any time through the Patient Portal. Cancellations will take effect at the end of the current billing cycle.</li>
                            <li><strong>Refunds:</strong> Subscription fees are non-refundable except where legally required. For physical shop products, please refer to our separate Return & Refund Policy.</li>
                        </ul>

                        <h3 className="text-navy-900 font-extrabold font-serif text-xl mt-8 mb-4 border-b border-navy-100 pb-2">
                            3. TeleRehab & Home Visit Protocols
                        </h3>
                        <ul className="text-navy-600 text-sm leading-relaxed space-y-2 list-disc pl-5">
                            <li><strong>Scheduling:</strong> Appointments must be booked at least 12 hours in advance. Rescheduling requests must be made 4 hours prior to the session.</li>
                            <li><strong>Environment:</strong> For TeleRehab and Home Visits, patients are responsible for ensuring a safe, well-lit, and hazard-free environment to perform prescribed exercises.</li>
                            <li>Our clinical therapists reserve the right to terminate a session if the environment is deemed unsafe or inappropriate.</li>
                        </ul>

                        <h3 className="text-navy-900 font-extrabold font-serif text-xl mt-8 mb-4 border-b border-navy-100 pb-2">
                            4. Patient Data & Privacy (HIPAA Alignment)
                        </h3>
                        <p className="text-navy-600 text-sm leading-relaxed">
                            We take your clinical data seriously. All consultation logs, pain progression matrices, and HEP (Home Exercise Program) tracking data are encrypted and securely stored. We do not sell your personal medical data to third parties. For full details, please review our Privacy Policy.
                        </p>

                        <h3 className="text-navy-900 font-extrabold font-serif text-xl mt-8 mb-4 border-b border-navy-100 pb-2">
                            5. B2B Partners (Turf Arena, Corporates)
                        </h3>
                        <p className="text-navy-600 text-sm leading-relaxed">
                            Affiliated athletes and employees accessing Urban Rehab through a B2B partner network (e.g., Turf Arena) are subject to the specific SLAs agreed upon with their respective organizations. Clearance status ("Return-to-Play") may be shared with designated coaches/managers as per the signed consent forms.
                        </p>

                        <h3 className="text-navy-900 font-extrabold font-serif text-xl mt-8 mb-4 border-b border-navy-100 pb-2">
                            6. Governing Law & Jurisdiction
                        </h3>
                        <p className="text-navy-600 text-sm leading-relaxed">
                            These Terms shall be governed and construed in accordance with the laws of India. Any disputes arising from or relating to these Terms of Service or your use of the Urban Rehab platform shall be subject to the exclusive jurisdiction of the courts located in <strong>Patna, Bihar</strong>.
                        </p>

                        <div className="mt-12 p-6 bg-gold-50/50 border border-gold-200 rounded-2xl">
                            <h4 className="text-navy-900 font-bold text-sm mb-2">Contact Us</h4>
                            <p className="text-navy-600 text-xs leading-relaxed">
                                If you have any questions about these Terms, please contact our administrative team at:<br />
                                <strong>Email:</strong> legal@urbanrehab.in<br />
                                <strong>Head Office:</strong> NPRC Global, Patna, Bihar, India
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}