import { Metadata } from "next";
import HajjPackage2026Client from "@/components/HajjPackage2026Client";

export const metadata: Metadata = {
    title: "Hajj 2026 Premium Package - Bismillah Haj Tours & Travels",
    description: "Join our premium Hajj 2026 journey. Experience 5-star comfort near Haram and Masjid Nabawi, A/B grade tents in Mina, and professional guidance throughout your pilgrimage.",
    openGraph: {
        title: "Hajj 2026 Premium Packages from Pune",
        description: "Experience a spiritually fulfilling Hajj 2026 with Bismillah Haj Tours. Premium 5-star hotels, Azizya stay near Jamrat, and dedicated private transport.",
    },
};

export default function HajjPackagePage() {
    return <HajjPackage2026Client />;
}
