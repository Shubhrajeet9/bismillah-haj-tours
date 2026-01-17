"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Ramadan Umrah 2026", href: "/ramadan-umrah-2026" },
    { name: "Special Offer", href: "/umrah-khidmat-offer" },
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={clsx(
                "fixed w-full z-50 transition-all duration-300 font-sans",
                scrolled
                    ? "bg-white/90 backdrop-blur-md shadow-sm py-2"
                    : "bg-transparent py-4"
            )}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3">
                        <div className="relative w-10 h-10 sm:w-12 sm:h-12">
                            <Image
                                src="/android-chrome-192x192.png"
                                alt="Bismillah Haj Tours Logo"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <div className="flex flex-col">
                            <span className={clsx(
                                "text-xl sm:text-2xl font-bold font-heading leading-none",
                                scrolled ? "text-emerald-700" : "text-emerald-800"
                            )}>
                                Bismillah Haj Tours
                            </span>
                            <span className="text-xs text-secondary-600 font-medium tracking-wide hidden sm:block mt-1">
                                Pvt. Ltd. | Trusted Khidmat
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={clsx(
                                    "text-sm font-medium transition-colors hover:text-emerald-600",
                                    pathname === link.href
                                        ? "text-emerald-600 font-semibold"
                                        : "text-gray-700"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a
                            href="tel:+919922998701"
                            className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-emerald-700 transition-colors flex items-center gap-2 shadow-lg shadow-emerald-600/20"
                        >
                            <Phone size={16} />
                            <span>+91 9922 998 701</span>
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-700 hover:text-emerald-600 focus:outline-none"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={clsx(
                                        "block px-3 py-3 rounded-md text-base font-medium transition-colors",
                                        pathname === link.href
                                            ? "bg-emerald-50 text-emerald-700"
                                            : "text-gray-700 hover:bg-gray-50 hover:text-emerald-600"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="mt-4 px-3">
                                <a
                                    href="tel:+919922998701"
                                    className="w-full bg-emerald-600 text-white px-4 py-3 rounded-xl text-center font-medium hover:bg-emerald-700 transition-colors flex justify-center items-center gap-2"
                                >
                                    <Phone size={18} />
                                    <span>Call Now</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
