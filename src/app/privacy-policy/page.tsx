import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
    title: "Privacy Policy | Urban Rehab",
    description: "Privacy Policy and Data Protection guidelines for Urban Rehab patients and users.",
};

export default function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-navy-50/30 flex flex-col font-sans">
            <Navbar />

            <main className="flex-1 pt-32 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-navy-100 overflow-hidden">

                    {/* Header Section */}
                    <div className="bg-navy-900 px-8 py-12 sm:px-12 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-gold-400/[0.08] to-transparent rounded-full blur-3xl pointer-events-none" />
                        <span className="inline-flex items-center gap-2 px-3 py-1 bg-gold-400/10 border border-gold-400/20 text-gold-400 text-[10px] font-bold tracking-[0.2em] uppercase rounded-full mb-4">
                            Legal Document
                        </span>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-white mb-4">
                            Privacy <span className="text-gold-400">Policy</span>
                        </h1>
                        <p className="text-navy-300 text-sm">
                            Last Updated: July 5, 2026 | NPRC Global
                        </p>
                    </div>

                    {/* Content Section */}
                    <div className="p-8 sm:p-12 prose prose-navy max-w-none text-navy-700 text-[15px] leading-relaxed">

                        <p className="font-semibold text-navy-900 text-base mb-8">
                            Welcome to Urban Rehab, a subsidiary of NPRC Global. We are committed to protecting your personal and medical information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services (Home Care, Clinic Visits, TeleRehab, and Urban Care+).
                        </p>

                        <h2 className="text-xl font-extrabold font-serif text-navy-900 mt-10 mb-4 border-b border-navy-100 pb-2">
                            1. Information We Collect
                        </h2>
                        <p>We collect information that you provide directly to us when you register, book a consultation, or use our digital tools. This includes:</p>
                        <ul className="list-disc pl-5 space-y-2 mt-3 mb-6">
                            <li><strong>Personal Identity Information:</strong> Full name, mobile number, email address, and physical address (for home visits).</li>
                            <li><strong>Clinical & Health Data:</strong> Pain scores, physical symptoms analyzed via our AI Checker, exercise logs, and rehabilitation progress.</li>
                            <li><strong>Account Information:</strong> Urban Care+ membership details, OTP login sessions, and transaction history.</li>
                        </ul>

                        <h2 className="text-xl font-extrabold font-serif text-navy-900 mt-10 mb-4 border-b border-navy-100 pb-2">
                            2. How We Use Your Information
                        </h2>
                        <p>Your data is strictly used to enhance your clinical recovery and provide seamless healthcare services:</p>
                        <ul className="list-disc pl-5 space-y-2 mt-3 mb-6">
                            <li>To schedule and manage your physiotherapy sessions (Home, Clinic, or Video).</li>
                            <li>To customize your Home Exercise Program (HEP) and track your gamified recovery.</li>
                            <li>To send automated WhatsApp alerts to our clinical team if your pain score spikes.</li>
                            <li>To process secure payments via Razorpay for products and subscriptions.</li>
                        </ul>

                        <h2 className="text-xl font-extrabold font-serif text-navy-900 mt-10 mb-4 border-b border-navy-100 pb-2">
                            3. Data Security & Medical Confidentiality
                        </h2>
                        <p>
                            We implement industry-standard security measures designed to protect your medical and personal data. Our digital infrastructure employs robust encryption and access controls. Clinical data is strictly accessible only by certified physiotherapists and your designated Care Manager.
                        </p>

                        <h2 className="text-xl font-extrabold font-serif text-navy-900 mt-10 mb-4 border-b border-navy-100 pb-2">
                            4. B2B Partners & Sports Affiliates
                        </h2>
                        <p>
                            If you are an athlete referred through our B2B partners (e.g., Turf Arena), we may share limited "Return-to-Play" clearance statuses and general recovery timelines with your organizational management to ensure safe athletic reintegration. Detailed clinical notes remain strictly confidential.
                        </p>

                        <h2 className="text-xl font-extrabold font-serif text-navy-900 mt-10 mb-4 border-b border-navy-100 pb-2">
                            5. Your Rights
                        </h2>
                        <p>You have the right to:</p>
                        <ul className="list-disc pl-5 space-y-2 mt-3 mb-6">
                            <li>Request access to your clinical records and exercise logs.</li>
                            <li>Update or correct your personal information via your Patient Portal.</li>
                            <li>Request the deletion of your account and associated non-clinical data, subject to local medical record retention laws.</li>
                        </ul>

                        <h2 className="text-xl font-extrabold font-serif text-navy-900 mt-10 mb-4 border-b border-navy-100 pb-2">
                            6. Contact Us
                        </h2>
                        <p>
                            If you have questions or comments about this Privacy Policy or our data practices, please contact our administrative team:
                        </p>
                        <div className="bg-navy-50 p-6 rounded-2xl mt-4 border border-navy-100">
                            <p className="font-bold text-navy-900">Urban Rehab - Head Office</p>
                            <p className="mt-1 text-sm text-navy-600">Patna, Bihar, India</p>
                            <p className="mt-1 text-sm text-navy-600">Email: legal@urbanrehab.in</p>
                            <p className="mt-1 text-sm text-navy-600">Phone: +91 XXXXX XXXXX</p>
                        </div>

                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}