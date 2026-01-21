import { Metadata } from "next";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
    title: "Contact Us - Bismillah Haj Tours & Travels",
    description: "Get in touch with Bismillah Haj Tours & Travels in Pune. Reach out for Umrah and Hajj inquiries, booking details, and spiritual guidance.",
    openGraph: {
        title: "Contact Bismillah Haj Tours - Pune Office",
        description: "Have questions about our packages? Contact our Pune office for Hajj and Umrah support. We are here to help you plan your sacred journey.",
    },
};

export default function ContactPage() {
    return <ContactClient />;
}
