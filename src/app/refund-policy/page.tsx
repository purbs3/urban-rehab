import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function RefundPolicyPage() {
    return (
        <main className="min-h-screen bg-navy-50/30 selection:bg-gold-400/30">
            <Navbar />

            {/* ─── Legal Page Hero ─── */}
            <section className="pt-32 pb-16 bg-navy-950 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-gold-400/[0.05] to-transparent rounded-full blur-3xl pointer-events-none" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 text-gold-400 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5">
                        Legal Information
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-white mb-4">
                        Refund & Cancellation Policy
                    </h1>
                    <p className="text-navy-300 text-sm sm:text-base max-w-2xl mx-auto">
                        Last updated: July 2026 • Urban Rehab by NPRC Global
                    </p>
                </div>
            </section>

            {/* ─── Content Section ─── */}
            <section className="py-16 lg:py-24 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">

                        {/* Left Sidebar Navigation */}
                        <aside className="lg:w-64 shrink-0 lg:sticky lg:top-32 space-y-2">
                            <h3 className="text-navy-900 font-extrabold text-sm uppercase tracking-wider mb-4 border-b border-navy-100 pb-2">
                                Legal Directory
                            </h3>
                            <a href="/terms-of-service" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-navy-500 hover:bg-white hover:text-navy-900 transition-all border border-transparent hover:border-navy-100">
                                Terms of Service
                            </a>
                            <a href="/privacy-policy" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-navy-500 hover:bg-white hover:text-navy-900 transition-all border border-transparent hover:border-navy-100">
                                Privacy Policy
                            </a>
                            <a href="/refund-policy" className="block px-4 py-2.5 rounded-xl text-sm font-bold bg-white text-gold-600 shadow-sm border border-gold-200/50 transition-all">
                                Refund Policy
                            </a>
                            <a href="/shipping-policy" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-navy-500 hover:bg-white hover:text-navy-900 transition-all border border-transparent hover:border-navy-100">
                                Shipping Policy
                            </a>
                        </aside>

                        {/* Main Content Area */}
                        <div className="flex-1 bg-white p-8 sm:p-12 rounded-3xl border border-navy-100 shadow-xl shadow-navy-900/[0.02]">
                            <div className="prose prose-navy max-w-none">

                                <h2 className="text-2xl font-extrabold font-serif text-navy-900 mb-4">1. Introduction</h2>
                                <p className="text-navy-600 text-sm leading-relaxed mb-8">
                                    At Urban Rehab (a unit of NPRC Global), we strive to provide the highest standard of clinical physiotherapy and rehabilitation services in Patna, Bihar. We understand that medical needs and circumstances can change. This policy outlines our guidelines for refunds and cancellations across our clinical services, Urban Care+ subscriptions, and e-commerce products.
                                </p>

                                <h2 className="text-2xl font-extrabold font-serif text-navy-900 mb-4">2. Clinical Services & Appointments</h2>
                                <p className="text-navy-600 text-sm leading-relaxed mb-4">
                                    This applies to all Home Visits, Clinic Consultations, and TeleRehab sessions booked through our platform:
                                </p>
                                <ul className="space-y-3 mb-8 text-sm text-navy-600 list-disc pl-5">
                                    <li><strong>Cancellations 24 Hours Prior:</strong> You may cancel or reschedule your appointment up to 24 hours before the scheduled time for a full 100% refund.</li>
                                    <li><strong>Late Cancellations:</strong> Cancellations made within 24 hours of the appointment time will incur a 50% cancellation fee to compensate our therapists' blocked time.</li>
                                    <li><strong>No-Shows:</strong> If the patient is entirely unreachable or absent during a scheduled home visit or clinic slot, no refund will be issued.</li>
                                </ul>

                                <h2 className="text-2xl font-extrabold font-serif text-navy-900 mb-4">3. Urban Care+ Memberships</h2>
                                <p className="text-navy-600 text-sm leading-relaxed mb-4">
                                    Our recovery packages and Urban Care+ subscriptions are designed as comprehensive care protocols:
                                </p>
                                <ul className="space-y-3 mb-8 text-sm text-navy-600 list-disc pl-5">
                                    <li><strong>Cooling-off Period:</strong> You can cancel any new Urban Care+ subscription within the first 3 days of purchase for a full refund, provided no home-visit or tele-rehab sessions have been utilized.</li>
                                    <li><strong>Mid-Plan Cancellations:</strong> If you wish to terminate a 15-day or 30-day package midway due to medical reasons, refunds will be issued on a pro-rata basis. The utilized sessions will be calculated at their standard individual rates, and the remaining balance will be refunded.</li>
                                </ul>

                                <h2 className="text-2xl font-extrabold font-serif text-navy-900 mb-4">4. E-Commerce Products (Shop)</h2>
                                <p className="text-navy-600 text-sm leading-relaxed mb-4">
                                    For physical rehabilitation equipment purchased via the Urban Rehab Shop:
                                </p>
                                <ul className="space-y-3 mb-8 text-sm text-navy-600 list-disc pl-5">
                                    <li><strong>7-Day Return Policy:</strong> Products can be returned within 7 days of delivery if they are defective, damaged in transit, or unopened in their original packaging.</li>
                                    <li><strong>Non-Returnable Items:</strong> For hygiene reasons, wearable supports (e.g., Posture Correctors, Knee Braces) and therapy gels cannot be returned once the seal is broken, unless there is a manufacturing defect.</li>
                                    <li><strong>Refund Process:</strong> Approved returns will be refunded to the original payment method within 5-7 business days after we receive and inspect the returned item.</li>
                                </ul>

                                <h2 className="text-2xl font-extrabold font-serif text-navy-900 mb-4">5. Contact Information</h2>
                                <p className="text-navy-600 text-sm leading-relaxed mb-8">
                                    For any refund or cancellation requests, please contact our administrative team directly. Include your Booking ID or Patient ID for faster resolution.
                                </p>

                                <div className="bg-navy-50 p-6 rounded-2xl border border-navy-100">
                                    <p className="text-sm font-bold text-navy-900 mb-1">NPRC Global Administrative Office</p>
                                    <p className="text-sm text-navy-600 mb-1">Email: <a href="mailto:support@urbanrehab.in" className="text-gold-600 hover:text-gold-500 transition-colors">support@urbanrehab.in</a></p>
                                    <p className="text-sm text-navy-600 mb-1">Phone: +91 XXXXX XXXXX</p>
                                    <p className="text-sm text-navy-600">Address: Patna, Bihar, India</p>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}