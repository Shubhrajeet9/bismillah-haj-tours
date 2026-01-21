import { Metadata } from "next";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Bismillah Haj Tours & Travels - Home",
  description: "Experience the most peaceful spiritual journey with Bismillah Haj Tours & Travels. We specialize in Umrah, Hajj, and Ziyarat tours with premium services from Pune.",
  openGraph: {
    title: "Bismillah Haj Tours & Travels - Pune's Most Trusted Umrah Agency",
    description: "Book your Umrah 2025/2026 packages from Pune. Premium hotels, local flights, and complete guidance.",
  },
};

export default function Home() {
  return <HomeClient />;
}
