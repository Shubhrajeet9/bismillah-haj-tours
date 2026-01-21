import { Metadata } from "next";
import AboutClient from "@/components/AboutClient";

export const metadata: Metadata = {
    title: "About Us - Bismillah Haj Tours & Travels",
    description: "Learn about Bismillah Haj Tours & Travels, based in Pune. We are dedicated to providing sincere and transparent Hajj and Umrah services with years of experience.",
    openGraph: {
        title: "About Bismillah Haj Tours & Travels - Pune",
        description: "Our mission is to serve the guests of Allah with sincerity and transparency. Meet our leadership and learn about our commitment to your spiritual journey.",
    },
};

export default function AboutPage() {
    return <AboutClient />;
}
