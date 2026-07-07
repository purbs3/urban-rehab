import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                phone: { label: "Phone Number", type: "text", placeholder: "+91" },
                password: { label: "Password/OTP", type: "password" }
            },
            async authorize(credentials) {
                // यह डमी डेटा है, बाद में इसे Drizzle ORM के ज़रिए PostgreSQL से वेरिफाई करेंगे

                // 1. सुपर-एडमिन लॉगिन
                if (credentials?.phone === "admin" && credentials?.password === "admin123") {
                    return { id: "1", name: "Dr. Purab", role: "super_admin" };
                }

                // 2. B2B पार्टनर लॉगिन
                if (credentials?.phone === "partner" && credentials?.password === "partner123") {
                    return { id: "2", name: "Turf Arena Admin", role: "partner" };
                }

                // 3. मरीज़ लॉगिन
                if (credentials?.phone === "9876543210" && credentials?.password === "1234") {
                    return { id: "3", name: "Rahul Kumar", role: "patient" };
                }

                return null;
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                // यूज़र का रोल JWT टोकन में सेव करें
                token.role = (user as any).role;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                // सेशन में टोकन से रोल पास करें
                (session.user as any).role = token.role;
            }
            return session;
        }
    },
    pages: {
        signIn: '/login', // अगर कोई बिना लॉगिन के सुरक्षित पेज खोलता है, तो यहाँ रीडायरेक्ट होगा
    },
    session: {
        strategy: "jwt",
    },
    secret: process.env.NEXTAUTH_SECRET,
};