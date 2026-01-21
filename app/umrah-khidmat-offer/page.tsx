import { Metadata } from "next";
import KhidmatClient from "@/components/KhidmatClient";

export const metadata: Metadata = {
    title: "Umrah Khidmat Offer - Special Group Discount",
    description: "Special discounted Umrah package with Bismillah Haj Tours. Save on your spiritual journey with our exclusive Khidmat offer. Limited slots available.",
    openGraph: {
        title: "Best Value Umrah Khidmat Offer - Save ₹20,000",
        description: "Exclusive group special Umrah package from Pune. Quality service at an unbeatable price. Join our next group departure.",
    },
};

export default function KhidmatPage() {
    return <KhidmatClient />;
}
