"use client";
import Link from "next/link";
import { MapPin, Phone, ArrowRight, Mail } from "lucide-react";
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
        <footer className="bg-[#FDFCF8] text-gray-900 pt-12 sm:pt-20 pb-8 relative overflow-hidden border-t border-stone-200 min-h-[auto] lg:aspect-[2.4/1] flex flex-col justify-end">
            {/* Scenic Background Image - Responsive */}
            <div className="absolute inset-0 z-0 opacity-100 pointer-events-none">
                <img
                    src="/footer-premium.png"
                    alt="Footer Scenery"
                    className="w-full h-full object-cover object-bottom sm:object-center"
                />
            </div>

            {/* Gradient overlay for text readability - stronger on mobile */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#FDFCF8] via-[#FDFCF8]/80 to-[#FDFCF8]/30 sm:from-[#FDFCF8]/90 sm:via-[#FDFCF8]/40 sm:to-transparent z-0 pointer-events-none"></div>

            {/* Content Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 transition-all duration-300">
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-4">

                    {/* Brand Column (4 cols) - Full width on mobile */}
                    <div className="col-span-2 sm:col-span-2 lg:col-span-4 space-y-4 sm:space-y-5">
                        <div className="flex flex-col">
                            <span className="text-[10px] sm:text-xs font-bold tracking-[0.3em] text-emerald-800 uppercase mb-1">Since Inception</span>
                            <h3 className="text-2xl sm:text-3xl font-bold font-heading text-gray-900 tracking-tight">
                                Bismillah <br className="hidden sm:block" />
                                <span className="text-emerald-900">Haj Tours</span>
                            </h3>
                        </div>
                        <p className="text-gray-800 leading-relaxed font-medium text-sm sm:text-base pr-4 max-w-sm">
                            "And proclaim to the people the Hajj..." <span className="text-[10px] sm:text-xs font-bold text-emerald-800">— Surah Al-Hajj [22:27]</span>
                        </p>

                        <div className="flex space-x-3 pt-2">
                            {[
                                { Icon: FaFacebook, href: "https://www.facebook.com/people/Bismillah-Haj-Umrah-Tour-pvt-ltd/61580424915586/" },
                                { Icon: FaInstagram, href: "https://www.instagram.com/bismillah_tours_and_travels/" },
                                { Icon: FaWhatsapp, href: "https://wa.me/919579411765" }
                            ].map(({ Icon, href }, i) => (
                                <a
                                    key={i}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/80 border border-stone-300 flex items-center justify-center text-emerald-900 hover:bg-emerald-900 hover:text-white hover:scale-110 transition-all duration-300 shadow-sm backdrop-blur-sm"
                                >
                                    <Icon size={14} className="sm:w-4 sm:h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Column (2 cols) */}
                    <div className="col-span-1 lg:col-span-2">
                        <h4 className="text-xs sm:text-sm font-bold text-gray-900 mb-3 sm:mb-4 font-heading uppercase tracking-wider border-b border-gray-400 pb-2 inline-block">Explore</h4>
                        <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                            {[
                                { label: "Our Story", href: "/about" },
                                { label: "Hajj 2026", href: "/hajj-package-2026" },
                                { label: "Ramadan 2026", href: "/ramadan-umrah-2026" },
                                { label: "Gallery", href: "/#gallery" }
                            ].map((link, i) => (
                                <li key={i}>
                                    <Link href={link.href} className="text-gray-800 hover:text-emerald-900 font-semibold transition-colors block">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Address/Contact Column (3 cols) */}
                    <div className="col-span-1 lg:col-span-3">
                        <h4 className="text-xs sm:text-sm font-bold text-gray-900 mb-3 sm:mb-4 font-heading uppercase tracking-wider border-b border-gray-400 pb-2 inline-block">Visit Us</h4>
                        <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
                            <li className="flex items-start gap-2 sm:gap-3">
                                <div className="mt-0.5 text-emerald-800 shrink-0"><MapPin size={16} className="sm:w-[18px] sm:h-[18px]" /></div>
                                <span className="text-gray-800 leading-relaxed font-medium">
                                    Next to Zam Zam Cafe, Kausarbagh, Kondhwa, Pune – 48
                                </span>
                            </li>
                            <li className="flex items-start gap-2 sm:gap-3">
                                <div className="mt-0.5 text-emerald-800 shrink-0"><Phone size={16} className="sm:w-[18px] sm:h-[18px]" /></div>
                                <div className="flex flex-col gap-1">
                                    <p className="text-gray-900 font-bold text-xs sm:text-sm">+91 9579 411 765</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Form Column (3 cols) - Full width on mobile */}
                    <div className="col-span-2 sm:col-span-2 lg:col-span-3">
                        <div className="bg-white/70 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-white/50 shadow-sm">
                            <h4 className="text-xs sm:text-sm font-bold text-emerald-900 mb-2 sm:mb-3 font-heading uppercase tracking-wide">Callback Request</h4>
                            {submitted ? (
                                <div className="bg-emerald-100 p-3 rounded-lg text-emerald-800 text-xs font-bold text-center animate-fade-in">
                                    We'll call you soon!
                                </div>
                            ) : (
                                <form className="flex flex-col sm:flex-row gap-2" onSubmit={handleFooterSubmit}>
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="Mobile Number"
                                        className="flex-1 bg-white/80 border border-stone-300 rounded-lg px-3 py-2.5 sm:py-2 text-gray-900 placeholder-gray-500 font-medium focus:outline-none focus:border-emerald-700 transition-all text-sm sm:text-xs"
                                        required
                                    />
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2.5 sm:py-2 px-4 rounded-lg transition-all shadow-sm hover:shadow-md disabled:opacity-50 text-sm sm:text-xs whitespace-nowrap"
                                    >
                                        Send
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar - Copyright */}
                <div className="border-t border-gray-300 mt-8 sm:mt-16 lg:mt-40 pt-4 sm:pt-6 text-center relative z-10">
                    <p className="text-gray-600 text-[10px] sm:text-xs font-medium">
                        © {new Date().getFullYear()} Bismillah Haj Tours & Travels. All rights reserved.
                    </p>
                </div>
            </div>

            {/* Subtle Bottom Border Strip */}
            <div className="absolute bottom-0 left-0 w-full h-1.5 sm:h-2 bg-gradient-to-r from-emerald-800 via-emerald-600 to-emerald-800 z-10"></div>
        </footer>
    );
}
