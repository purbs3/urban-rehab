"use client";

import { signIn, getSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
    // स्टेट्स और राऊटर को यहाँ डिक्लेयर करना ज़रूरी है
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        // तुम्हारे नए authOptions के हिसाब से 'mobile' और 'otp' भेजना है
        const res = await signIn("credentials", {
            mobile: phone,
            otp: password,
            redirect: false,
        });

        if (res?.error) {
            setError("Invalid credentials. Please try again.");
            setLoading(false);
        } else {
            // लॉगिन सफल होने पर सेशन डेटा निकालें
            const session = await getSession();
            const role = (session?.user as any)?.role;

            // Role के आधार पर सही पेज पर रीडायरेक्ट करें
            if (role === "super_admin") {
                router.push("/admin");
            } else if (role === "partner") {
                router.push("/partner/dashboard");
            } else if (role === "patient") {
                router.push("/patient/dashboard");
            } else {
                router.push("/"); // अगर कोई रोल नहीं है तो होमपेज पर भेजें
            }

            router.refresh();
        }
    };

    return (
        <div className="min-h-screen bg-navy-50 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Styling */}
            <div className="absolute top-0 left-0 w-full h-96 bg-navy-950 rounded-b-[4rem] sm:rounded-b-[8rem]"></div>
            <div className="absolute top-10 right-10 w-64 h-64 bg-gold-400/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 w-full max-w-md">
                {/* Logo Section */}
                <div className="text-center mb-8">
                    <a href="/" className="inline-block">
                        <img
                            src="/urban-rehab-logo.png"
                            alt="Urban Rehab Logo"
                            className="h-21 mx-auto object-contain brightness-130 contrast-45 drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]"
                        />
                    </a>
                    <h1 className="mt-6 text-2xl font-extrabold font-serif text-white">Welcome Back</h1>
                    <p className="text-navy-300 text-sm mt-2">Login to your NPRC Global account</p>
                </div>

                {/* Login Card */}
                <div className="bg-white rounded-3xl shadow-2xl p-8 border border-navy-100">
                    <form onSubmit={handleLogin} className="space-y-6">

                        {/* Phone Number Input */}
                        <div>
                            <label className="block text-[11px] font-extrabold text-navy-400 uppercase tracking-widest mb-2">
                                Mobile Number / User ID
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <svg className="w-5 h-5 text-navy-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                </div>
                                <input
                                    type="text"
                                    required
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3.5 bg-navy-50/50 border border-navy-200 rounded-xl text-sm font-medium focus:outline-none focus:border-gold-500 focus:bg-white transition-colors"
                                    placeholder="Enter your registered number"
                                />
                            </div>
                        </div>

                        {/* Password / OTP Input */}
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <label className="block text-[11px] font-extrabold text-navy-400 uppercase tracking-widest">
                                    Password / OTP
                                </label>
                                <a href="#" className="text-[10px] font-bold text-gold-600 hover:underline">Forgot?</a>
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <svg className="w-5 h-5 text-navy-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3.5 bg-navy-50/50 border border-navy-200 rounded-xl text-sm font-medium focus:outline-none focus:border-gold-500 focus:bg-white transition-colors"
                                    placeholder="Enter password or OTP"
                                />
                            </div>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="p-3 bg-red-50 border border-red-100 rounded-lg flex items-center gap-2 text-red-600 text-xs font-bold fade-in-up">
                                <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                                {error}
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-navy-900 text-white font-extrabold text-xs uppercase tracking-widest rounded-xl shadow-lg hover:bg-gold-400 hover:text-navy-900 transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    Authenticating...
                                </>
                            ) : (
                                <>
                                    Secure Login
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-navy-50 text-center">
                        <p className="text-[10px] text-navy-400 font-bold uppercase tracking-widest">Need help accessing your account?</p>
                        <p className="text-xs text-navy-600 mt-1">Contact Clinic Support at <span className="font-bold text-navy-900">support@urbanrehab.in</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
}