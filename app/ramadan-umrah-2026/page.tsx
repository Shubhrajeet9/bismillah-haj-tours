import { Metadata } from "next";
import RamadanClient from "@/components/RamadanClient";

export const metadata: Metadata = {
    title: "Ramadan Umrah 2026 - Bismillah Haj Tours & Travels",
    description: "Spend your Ramadan in Makkah & Madinah. Full month and 15-day Ramadan Umrah 2026 packages from Pune. Premium hotels and complete spiritual guidance.",
    openGraph: {
        title: "Ramadan Umrah 2026 Packages from Pune",
        description: "Experience the blessings of Ramadan in the Holy Lands. Premium Full Month and 15-day packages available. Book now with Bismillah Haj Tours.",
    },
};

export default function RamadanPage() {
    return <RamadanClient />;
}
