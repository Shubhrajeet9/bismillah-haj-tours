import { Metadata } from "next";
import RegularUmrahClient from "@/components/RegularUmrahClient";

export const metadata: Metadata = {
    title: "15 Days Regular Umrah Package - Bismillah Haj Tours",
    description: "Standard 15-day Umrah packages from Pune. Flexible dates, comfortable hotels, and dedicated support for your pilgrimage.",
    openGraph: {
        title: "Comfortable 15 Days Regular Umrah from Pune",
        description: "Budget-friendly 15-day Umrah packages. Includes flights, visa, hotels, and meals. Book your spiritual journey today.",
    },
};

export default function RegularUmrahPage() {
    return <RegularUmrahClient />;
}
