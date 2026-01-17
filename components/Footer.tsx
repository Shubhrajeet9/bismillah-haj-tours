"use client";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp, FaFacebook, FaInstagram } from "react-icons/fa";
import { useState } from "react";
import { GOOGLE_SCRIPT_URL } from "@/lib/constants";

export default function Footer() {
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleFooterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitting(true);
        const form = e.currentTarget;
        const formData = new FormData(form);
        const data = new URLSearchParams();
        data.append("phone", formData.get("phone") as string);
        data.append("source", "Footer Callback");

        try {
            if (GOOGLE_SCRIPT_URL) {
                await fetch(GOOGLE_SCRIPT_URL, {
                    method: "POST",
                    body: data,
                });
            } else {
                await new Promise(resolve => setTimeout(resolve, 1000));
            }
            setSubmitted(true);
            form.reset();
            setTimeout(() => setSubmitted(false), 3000);
        } catch (error) {
            console.error("Footer form error", error);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Info */}
                    <div>
                        <h3 className="text-2xl font-bold font-heading text-emerald-400 mb-4">
                            Bismillah Haj Tours
                        </h3>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Serving the guests of Allah with sincerity, comfort, and verified guidance since our inception. Your journey of a lifetime begins here.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <FaFacebook size={24} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <FaInstagram size={24} />
                            </a>
                            <a href="https://wa.me/919922998701" className="text-gray-400 hover:text-white transition-colors">
                                <FaWhatsapp size={24} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/about" className="text-gray-400 hover:text-emerald-400 transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/services" className="text-gray-400 hover:text-emerald-400 transition-colors">
                                    Our Services
                                </Link>
                            </li>
                            <li>
                                <Link href="/ramadan-umrah-2026" className="text-gray-400 hover:text-emerald-400 transition-colors">
                                    Ramadan Umrah 2026
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-gray-400 hover:text-emerald-400 transition-colors">
                                    Contact Support
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Details */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-emerald-500 mt-1 shrink-0" size={18} />
                                <span className="text-gray-400 text-sm">
                                    Next to Zam Zam Cafe, Kausarbagh, Kondhwa, Pune – 48
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-emerald-500 shrink-0" size={18} />
                                <div className="flex flex-col">
                                    <span className="text-gray-400 text-sm">Haji Alim Inamdar: +91 9922 998 701</span>
                                    <span className="text-gray-400 text-sm">Haji A. Basit Sahab: +91 9890 024 227</span>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter / CTA */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-6">Request Callback</h4>
                        <p className="text-gray-400 mb-4 text-sm">
                            Leave your number and we will call you back shortly.
                        </p>
                        {submitted ? (
                            <div className="bg-emerald-900/50 p-4 rounded-lg border border-emerald-500/30 text-emerald-400 text-sm text-center">
                                Request sent! We'll call you soon.
                            </div>
                        ) : (
                            <form className="space-y-2" onSubmit={handleFooterSubmit}>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Mobile Number"
                                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                                    required
                                />
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 rounded-lg transition-colors disabled:opacity-50"
                                >
                                    {submitting ? "Sending..." : "Request Call"}
                                </button>
                            </form>
                        )}
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
                    <p>© {new Date().getFullYear()} Bismillah Haj Tours And Travels Pvt. Ltd. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
