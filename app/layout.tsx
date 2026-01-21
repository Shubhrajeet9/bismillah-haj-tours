import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import CallbackPopupModal from "@/components/CallbackPopupModal";
import ReelsWidget from "../components/ReelsWidget";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bismillah Haj Tours & Travels - Premium Umrah & Hajj Services in Pune",
  description: "Trusted Umrah & Hajj services in Pune. We provide premium stays, guided ziyarat, and complete spiritual support for your sacred journey to Makkah and Madinah.",
  keywords: ["Umrah Pune", "Hajj Tours Pune", "Bismillah Haj Tours", "Ramadan Umrah 2026", "Premium Umrah Packages", "Hajj Khidmat", "Best Umrah Agency Pune"],
  authors: [{ name: "Bismillah Haj Tours" }],
  creator: "Bismillah Haj Tours",
  publisher: "Bismillah Haj Tours",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-32x32.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Bismillah Haj Tours & Travels - Umrah & Hajj Khidmat",
    description: "Your trusted partner for Umrah and Hajj in Pune. Experience a peaceful spiritual journey with Bismillah Haj Tours.",
    url: "https://bismillahhajtours.com",
    siteName: "Bismillah Haj Tours",
    images: [
      {
        url: "/kaaba-hero.png",
        width: 1200,
        height: 630,
        alt: "Kaaba Makkah - Bismillah Haj Tours",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bismillah Haj Tours & Travels - Umrah & Hajj Khidmat",
    description: "Premium Umrah & Hajj services in Pune. Peace of mind for your spiritual journey.",
    images: ["/kaaba-hero.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${inter.variable} font-sans antialiased text-gray-900 bg-white`}
      >
        <Navbar />
        <main className="min-h-screen pt-16">
          {children}
        </main>
        <Footer />
        <ReelsWidget />
        <WhatsAppFloatingButton />
        <CallbackPopupModal />
      </body>
    </html>
  );
}
