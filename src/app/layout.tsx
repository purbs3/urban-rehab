import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { CartProvider } from "@/lib/CartContext"; // 🟢 कार्ट प्रोवाइडर को इम्पोर्ट किया गया
import Preloader from "./components/Preloader";

export const metadata: Metadata = {
  title: "Urban Rehab | Premium Physiotherapy & Advanced Rehab in Patna",
  description:
    "Restoring Motion, Wherever You Are. Premium Care — at your Home, in our Clinic, or via Video Consultation. Expert neuro-rehab, MSK, sports injury & post-op care by Dr. Purab Sinha & NPRC Global.",
  keywords:
    "physiotherapy Patna, neuro rehabilitation, sports injury rehab, home physiotherapy, video physiotherapy consultation, Urban Rehab, NPRC Global, Dr Purab Sinha, stroke recovery Bihar, ACL rehab Patna, Urban Care+, HEP portal",
  openGraph: {
    title: "Urban Rehab | Premium Care. Anywhere.",
    description:
      "Expert Physiotherapy & Advanced Rehab — at your Home, in our Clinic, or via Video Consultation. Shop recovery products & join Urban Care+ membership.",
    type: "website",
    siteName: "Urban Rehab",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-slate-900 antialiased font-sans overflow-x-hidden">
        <Preloader />
        <LanguageProvider>
          {/* 🟢 CartProvider को यहाँ जोड़ा गया, ताकि पूरी वेबसाइट पर कार्ट काम करे */}
          <CartProvider>
            {children}
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}