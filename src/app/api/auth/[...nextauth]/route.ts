import NextAuth from "next-auth/next";
import CredentialsProvider from "next-auth/providers/credentials";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

import { db } from "@/db";
import { users, admins } from "@/db/schema";

export const authOptions = {
    providers: [
        CredentialsProvider({
            name: "Secure Login",
            credentials: {
                // 🟢 इसे वापस phone कर दिया है ताकि आपके फ्रंटएंड से मैच हो जाए
                phone: { label: "User ID / Mobile Number", type: "text" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials: any) {
                // फ्रंटएंड से phone आ रहा है या username, दोनों को हैंडल कर लिया
                const loginId = credentials?.phone || credentials?.username;
                const pass = credentials?.password;

                if (!loginId || !pass) {
                    console.log("❌ Frontend से ID या Password खाली आ रहा है!");
                    return null;
                }

                console.log("👉 लॉगिन का प्रयास हो रहा है ID:", loginId);

                // 🚀 1. FAIL-SAFE ADMIN BYPASS (सीधा एंट्री)
                if (loginId === "admin" && pass === "Purab@2003") {
                    console.log("✅ Fail-Safe Admin Login Successful!");
                    return {
                        id: "admin_master_1",
                        name: "Dr. Purab Sinha",
                        email: "admin",
                        role: "super_admin",
                        b2bPartner: null
                    };
                }

                try {
                    // 2. डेटाबेस में Admin टेबल चेक करें
                    const adminRecord = await db.select().from(admins).where(eq(admins.username, loginId)).limit(1);

                    if (adminRecord.length > 0) {
                        const isValid = await bcrypt.compare(pass, adminRecord[0].password);
                        if (isValid) {
                            console.log("✅ Database Admin Login Successful!");
                            return { id: adminRecord[0].id.toString(), name: "Super Admin", email: adminRecord[0].username, role: "super_admin", b2bPartner: null };
                        }
                        console.log("❌ Admin का पासवर्ड गलत है!");
                        return null;
                    }

                    // 3. Users टेबल में चेक करें
                    const userRecord = await db.select().from(users).where(eq(users.mobile, loginId)).limit(1);

                    if (userRecord.length > 0) {
                        if (!userRecord[0].password) {
                            console.log("❌ इस अकाउंट का पासवर्ड सेट नहीं है!");
                            return null;
                        }

                        const isValid = await bcrypt.compare(pass, userRecord[0].password);
                        if (isValid) {
                            console.log("✅ User Login Successful!");
                            return { id: userRecord[0].id.toString(), name: userRecord[0].name, email: userRecord[0].mobile, role: userRecord[0].role, b2bPartner: userRecord[0].b2bPartner };
                        }
                        console.log("❌ User का पासवर्ड गलत है!");
                        return null;
                    }

                    console.log("❌ यह ID डेटाबेस में मिली ही नहीं!");
                    return null;

                } catch (error) {
                    console.log("🔥 DB ERROR:", error);
                    return null;
                }
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }: any) {
            if (user) {
                token.role = user.role;
                token.b2bPartner = user.b2bPartner;
                token.mobile = user.email;
            }
            return token;
        },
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
    },
    session: {
        strategy: "jwt" as const,
        maxAge: 7 * 24 * 60 * 60,
    },
    secret: process.env.NEXTAUTH_SECRET || "fallback_secret_key",
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };