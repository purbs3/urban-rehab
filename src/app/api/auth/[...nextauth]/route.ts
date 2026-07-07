import NextAuth from "next-auth/next";
import CredentialsProvider from "next-auth/providers/credentials";
import { db } from "@/db";
import { users, otpVerifications } from "@/db/schema";
import { and, eq, gte } from "drizzle-orm";

export const authOptions = {
    providers: [
        CredentialsProvider({
            name: "Secure Login",
            credentials: {
                // यहाँ frontend के हिसाब से phone और password सेट कर दिया है 
                // और password का टाइप "password" कर दिया है ताकि वह छिप कर दिखे
                phone: { label: "Mobile Number / User ID", type: "text" },
                password: { label: "Password / OTP", type: "password" },
            },
            async authorize(credentials: { phone?: string; password?: string } | undefined) {
                if (!credentials?.phone || !credentials?.password) {
                    throw new Error("मोबाइल नंबर और पासवर्ड/OTP आवश्यक हैं।");
                }

                // 🔴 --- TESTING BYPASS START (विकास के समय के लिए) --- 🔴
                if (credentials.phone === "admin" && credentials.password === "admin123") {
                    return { id: "1", name: "Dr. Purab", email: "admin", role: "super_admin", b2bPartner: null } as any;
                }
                if (credentials.phone === "partner" && credentials.password === "partner123") {
                    return { id: "2", name: "Turf Arena Admin", email: "partner", role: "partner", b2bPartner: "turf_arena" } as any;
                }
                if (credentials.phone === "9876543210" && credentials.password === "1234") {
                    return { id: "3", name: "Rahul Kumar", email: "9876543210", role: "patient", b2bPartner: null } as any;
                }
                // 🔴 --- TESTING BYPASS END --- 🔴

                // 1. डेटाबेस में वैलिड और एक्टिव OTP की जांच करें
                const validOtpEntry = await db
                    .select()
                    .from(otpVerifications)
                    .where(
                        and(
                            eq(otpVerifications.mobile, credentials.phone),
                            eq(otpVerifications.otp, credentials.password), // पासवर्ड फील्ड में OTP जा रहा है
                            gte(otpVerifications.expiresAt, new Date()) // एक्सपायर नहीं होना चाहिए
                        )
                    )
                    .limit(1);

                if (validOtpEntry.length === 0) {
                    throw new Error("गलत या एक्सपायर्ड क्रेडेंशियल्स। कृपया पुनः प्रयास करें।");
                }

                // 2. यूजर का डेटा निकालें
                const user = await db.select().from(users).where(eq(users.mobile, credentials.phone)).limit(1);

                if (user.length === 0) return null;

                // OTP वेरिफिकेशन सफल होने पर उसे डिलीट कर दें ताकि दोबारा इस्तेमाल न हो सके
                await db.delete(otpVerifications).where(eq(otpVerifications.mobile, credentials.phone));

                // NextAuth को यूजर ऑब्जेक्ट पास करें
                return {
                    id: user[0].id.toString(),
                    name: user[0].name,
                    email: user[0].mobile, // ईमेल की जगह मोबाइल नंबर मैप कर रहे हैं
                    role: user[0].role,
                    b2bPartner: user[0].b2bPartner
                } as any;
            },
        }),
    ],
    callbacks: {
        // टोकन में यूजर रोल और B2B डेटा इंजेक्ट करें
        async jwt({ token, user }: any) {
            if (user) {
                token.role = user.role;
                token.b2bPartner = user.b2bPartner;
                token.mobile = user.email;
            }
            return token;
        },
        // क्लाइंट-साइड सेशन में रोल और B2B की उपलब्धता सुनिश्चित करें
        async session({ session, token }: any) {
            if (session.user) {
                session.user.role = token.role;
                session.user.b2bPartner = token.b2bPartner;
                session.user.mobile = token.mobile;
            }
            return session;
        },
    },
    pages: {
        signIn: "/login",
        error: "/login",
    },
    session: {
        strategy: "jwt" as const,
        maxAge: 7 * 24 * 60 * 60, // 7 दिनों का सेशन लॉग-इन रहेगा
    },
    secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };