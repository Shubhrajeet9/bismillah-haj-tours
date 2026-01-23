"use client";

import { Calendar, Check, Plane, Clock, Hotel, Utensils, Award, FileCheck, Briefcase, Bus, MapPin, Shirt, Droplet, Repeat, Bell, User, Car, Gift, Percent, Map } from "lucide-react";
import { FaMosque, FaKaaba } from "react-icons/fa";
import HotelCard from "@/components/HotelCard";
import Image from "next/image";
import { useState } from "react";
import FadeIn from "@/components/FadeIn";
import PackageCountdown from "@/components/PackageCountdown";
import HajjGallery from "@/components/HajjGallery";
import Testimonials from "@/components/Testimonials";
import FAQAccordion from "@/components/FAQAccordion";

export default function HajjPackage2026Client() {
    const openBookingModal = () => {
        if (typeof window !== "undefined") {
            window.dispatchEvent(new Event("open-booking-modal"));
        }
    };

    return (
        <div className="bg-slate-50 min-h-screen pb-24">
            {/* Hero Header */}
            <div className="relative bg-[#1a3a3a] text-white py-32 overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
                <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-emerald-500/10 to-transparent"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <FadeIn>
                        <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-800/50 text-emerald-200 text-sm font-semibold mb-6 border border-emerald-700 backdrop-blur-sm">
                            Limited Seats for Hajj 1447H
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 tracking-tight">Hajj 2026 Premium Journey</h1>
                        <p className="text-emerald-100/80 text-xl max-w-3xl mx-auto font-light leading-relaxed">
                            Experience the pilgrimage of a lifetime with unmatched comfort, spiritual guidance, and premium proximity to the Holy Sites.
                        </p>
                    </FadeIn>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
                {/* quick info bar */}
                <FadeIn delay={0.2} className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 mb-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-100">
                        <div className="flex items-center gap-4 px-4">
                            <div className="bg-emerald-100 p-3 rounded-2xl text-emerald-700">
                                <Calendar size={28} />
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Departure</p>
                                <p className="text-lg font-bold text-gray-900 leading-tight">3 Days Before Hajj</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 pt-6 md:pt-0 px-4">
                            <div className="bg-emerald-100 p-3 rounded-2xl text-emerald-700">
                                <Clock size={28} />
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Total Duration</p>
                                <p className="text-lg font-bold text-gray-900 leading-tight">40 Days Journey</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 pt-6 md:pt-0 px-4">
                            <div className="bg-emerald-100 p-3 rounded-2xl text-emerald-700">
                                <Bus size={28} />
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Transport</p>
                                <p className="text-lg font-bold text-gray-900 leading-tight">Private Bus Service</p>
                            </div>
                        </div>
                        <div className="flex flex-col justify-center pt-6 md:pt-0 px-4">
                            <button
                                onClick={openBookingModal}
                                className="w-full bg-emerald-600 text-white font-bold py-3.5 rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 active:scale-95"
                            >
                                Book Your Seat
                            </button>
                        </div>
                    </div>
                </FadeIn>

                {/* Countdown */}
                <FadeIn delay={0.3} className="mb-16">
                    <PackageCountdown
                        targetDate={new Date("2026-05-25T00:00:00")}
                        title="Hajj 2026 Countdown"
                        subtitle="Tentative Start: May 25, 2026"
                    />
                </FadeIn>

                {/* stay Itinerary Section - Full Details */}
                <div className="mb-20">
                    <FadeIn className="mb-12">
                        <div className="flex flex-col md:flex-row gap-4 items-baseline mb-2">
                            <h2 className="text-4xl font-bold text-gray-900 font-heading">Full Stay Itinerary</h2>
                            <span className="text-emerald-600 font-medium font-sans">Detailed 40-Day sacred plan</span>
                        </div>
                        <p className="text-gray-500 mb-8 max-w-2xl">Every phase of your journey is planned for maximum ibadah and comfort. We provide end-to-end support for a peaceful pilgrimage.</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                            {[
                                {
                                    phase: "Arrival",
                                    title: "Departure",
                                    days: "3 Days Before Hajj",
                                    icon: <Plane className="text-emerald-700" size={24} />,
                                    features: ["Arrival in KSA", "Initial Preparations", "Hajj Rituals Guide"],
                                    styles: {
                                        bg: "bg-emerald-50/50",
                                        border: "border-emerald-100 hover:border-emerald-300",
                                        pill: "text-emerald-600",
                                        iconBg: "text-emerald-800 border-emerald-100",
                                        days: "text-emerald-700",
                                        dot: "bg-emerald-500"
                                    }
                                },
                                {
                                    phase: "Hajj Days",
                                    title: "5 Days of Hajj",
                                    days: "5 Days",
                                    icon: <MapPin className="text-amber-700" size={24} />,
                                    features: [
                                        "Azizya Hotel (Close to Jamrat, Zone 3)",
                                        "Mina Tent (A/B Grade)",
                                        "Tawaf-e-Ziyarat (Day 3)",
                                        "Private Bus Service",
                                        "Add-on: Kurbani Assistance"
                                    ],
                                    styles: {
                                        bg: "bg-amber-50/50",
                                        border: "border-amber-100 hover:border-amber-300",
                                        pill: "text-amber-600",
                                        iconBg: "text-amber-800 border-amber-100",
                                        days: "text-amber-700",
                                        dot: "bg-amber-500"
                                    }
                                },
                                {
                                    phase: "Shifting",
                                    title: "Post-Hajj Stay",
                                    days: "9 Days",
                                    icon: <Clock className="text-blue-700" size={24} />,
                                    features: ["Stay again at Azizya", "Relax & Recover", "Post-Hajj Ibadah"],
                                    styles: {
                                        bg: "bg-blue-50/50",
                                        border: "border-blue-100 hover:border-blue-300",
                                        pill: "text-blue-600",
                                        iconBg: "text-blue-800 border-blue-100",
                                        days: "text-blue-700",
                                        dot: "bg-blue-500"
                                    }
                                },
                                {
                                    phase: "Makkah",
                                    title: "Makkah Stay",
                                    days: "9 Days",
                                    icon: <FaKaaba className="text-slate-800" size={22} />,
                                    features: [
                                        "Makrim Hotel (5 Star)",
                                        "250m from Haram",
                                        "Focus on Umrah & Tawaf"
                                    ],
                                    styles: {
                                        bg: "bg-slate-100/80",
                                        border: "border-slate-200 hover:border-slate-400",
                                        pill: "text-slate-700",
                                        iconBg: "text-slate-900 border-slate-200",
                                        days: "text-slate-700",
                                        dot: "bg-slate-800"
                                    }
                                },
                                {
                                    phase: "Madina",
                                    title: "Madina Stay",
                                    days: "9 Days",
                                    icon: <FaMosque className="text-emerald-700" size={22} />,
                                    features: [
                                        "Haya Plaza (5 Star)",
                                        "150m from Masjid-e-Nabawi",
                                        "Peaceful Ziyarat"
                                    ],
                                    styles: {
                                        bg: "bg-emerald-50/50",
                                        border: "border-emerald-100 hover:border-emerald-300",
                                        pill: "text-emerald-600",
                                        iconBg: "text-emerald-800 border-emerald-100",
                                        days: "text-emerald-700",
                                        dot: "bg-emerald-500"
                                    }
                                }
                            ].map((item, idx) => (
                                <div key={idx} className={`${item.styles.bg} p-6 rounded-[2rem] border ${item.styles.border} shadow-sm hover:shadow-lg transition-all duration-300 group flex flex-col h-full hover:-translate-y-1`}>
                                    <div className="flex justify-between items-start mb-6">
                                        <span className={`text-[10px] font-bold uppercase tracking-widest ${item.styles.pill} bg-white px-2 py-1 rounded-full shadow-sm`}>{item.phase}</span>
                                        <div className={`bg-white p-3 rounded-2xl shadow-sm border ${item.styles.iconBg} group-hover:scale-110 transition-transform`}>{item.icon}</div>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-1 font-heading">{item.title}</h3>
                                    <p className={`${item.styles.days} font-bold text-sm mb-4`}>{item.days}</p>

                                    <ul className="space-y-2.5 mt-auto">
                                        {item.features.map((feature, i) => (
                                            <li key={i} className="flex items-start gap-2.5 text-[11px] text-gray-700 font-medium leading-tight">
                                                <div className={`mt-1 min-w-[5px] h-[5px] rounded-full ${item.styles.dot} shadow-sm`} />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </FadeIn>
                </div>

                {/* Hotels Section */}
                <div className="mb-24">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 font-heading mb-4">Premium Accommodations</h2>
                        <div className="h-1 w-20 bg-emerald-600 mx-auto rounded-full"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 max-w-5xl mx-auto">
                        <HotelCard
                            name="Makrim (5 Star)"
                            location="Makkah"
                            distance="Approx. 250 meters from Haram"
                            rating={5}
                            imageSrc="/hotels/makrim.jpg"
                            features={["Near Haram", "Buffet Meals", "Premium Rooms"]}
                        />
                        <HotelCard
                            name="Haya Plaza (5 Star)"
                            location="Madinah"
                            distance="Approx. 150 meters from Masjid-e-Nabawi"
                            rating={5}
                            imageSrc="/hotels/plaza.jpg"
                            features={["150m from Gate", "Fine Dining", "Luxury Stay"]}
                        />
                    </div>
                </div>


                {/* Included in Package - New Design */}
                <FadeIn className="mb-24">
                    <div className="max-w-7xl mx-auto px-4">
                        {/* Inclusions */}
                        <div className="mb-16">
                            <div className="flex items-center gap-4 mb-10">
                                <div className="h-10 w-1.5 bg-blue-600 rounded-full"></div>
                                <h2 className="text-3xl font-bold text-gray-900 font-heading">Package Inclusions</h2>
                            </div>

                            <div className="grid grid-cols-4 md:grid-cols-9 gap-6 lg:gap-8">
                                {[
                                    { icon: <FileCheck className="w-6 h-6" />, label: "Hajj Visa" },
                                    { icon: <Plane className="w-6 h-6" />, label: "Ticket" },
                                    { icon: <Hotel className="w-6 h-6" />, label: "Stay" },
                                    { icon: <Utensils className="w-6 h-6" />, label: "Meals" },
                                    { icon: <Shirt className="w-6 h-6" />, label: "Laundry" },
                                    { icon: <Bus className="w-6 h-6" />, label: "Transport" },
                                    { icon: <Droplet className="w-6 h-6" />, label: "Zam Zam" },
                                    { icon: <MapPin className="w-6 h-6" />, label: "Ziyarat" },
                                    {
                                        icon: <Repeat className="w-6 h-6" />,
                                        label: "Tawaf",
                                        highlight: true,
                                        color: "bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-200",
                                        details: "Brief stop at hotel, then straight to Haram for Tawaf-e-Ziyarat on Day 3 of Hajj (10th Dhul Hijjah)."
                                    },
                                ].map((item, i) => (
                                    <div key={i} className="flex flex-col items-center text-center gap-4 group relative cursor-help">
                                        <div className={`w-16 h-16 rounded-full border flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${item.highlight ? item.color : "border-emerald-400 text-emerald-600 bg-white hover:bg-emerald-50"}`}>
                                            {item.icon}
                                        </div>
                                        <span className={`text-xs font-bold uppercase tracking-wider ${item.highlight ? "text-emerald-700 font-black" : "text-gray-900"}`}>{item.label}</span>

                                        {/* Tooltip */}
                                        {item.details && (
                                            <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-48 bg-gray-900 text-white text-[10px] p-3 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20 shadow-xl border border-gray-700">
                                                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-2 border-8 border-transparent border-t-gray-900"></div>
                                                <p className="leading-relaxed font-medium">{item.details}</p>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Exclusions */}
                        <div>
                            <div className="flex items-center gap-4 mb-10">
                                <div className="h-10 w-1.5 bg-emerald-600 rounded-full"></div>
                                <h2 className="text-3xl font-bold text-gray-900 font-heading">Package Exclusions</h2>
                            </div>

                            <div className="grid grid-cols-4 md:grid-cols-7 gap-6 lg:gap-10">
                                {[
                                    { icon: <Briefcase size={20} />, label: "Excess Baggage" },
                                    { icon: <Bell size={20} />, label: "Room Service" },
                                    { icon: <User size={20} />, label: "Porter Services" },
                                    { icon: <Car size={20} />, label: "Individual Transfer" },
                                    { icon: <Percent size={20} />, label: "GST & TCS" },
                                    {
                                        icon: <Gift size={20} />,
                                        label: "Qurbani",
                                        highlight: true,
                                        color: "bg-slate-800 text-amber-400 border-slate-800 shadow-lg",
                                        details: "Optional add-on. We can arrange your Qurbani in a government-recognized slaughterhouse for peace of mind."
                                    },
                                ].map((item, i) => (
                                    <div key={i} className="flex flex-col items-center text-center gap-4 group relative cursor-help">
                                        <div className={`w-16 h-16 rounded-full border flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${item.highlight ? item.color : "border-red-200 text-red-300 bg-white hover:bg-red-50"}`}>
                                            {item.icon}
                                        </div>
                                        <span className={`text-[10px] font-bold uppercase tracking-wider ${item.highlight ? "text-slate-800 font-black" : "text-gray-400"}`}>{item.label}</span>

                                        {/* Tooltip */}
                                        {item.details && (
                                            <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-48 bg-gray-900 text-white text-[10px] p-3 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20 shadow-xl border border-gray-700">
                                                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-2 border-8 border-transparent border-t-gray-900"></div>
                                                <p className="leading-relaxed font-medium">{item.details}</p>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </FadeIn>

                {/* Additional Sections for Richer Experience */}
                <HajjGallery />
                <Testimonials />
                <FAQAccordion />

                {/* Final CTA */}
                <FadeIn className="text-center bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] bg-emerald-900 rounded-[4rem] p-16 md:p-24 text-white shadow-2xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-emerald-950/20"></div>
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-6xl font-bold mb-8 font-heading leading-tight tracking-tight">Begin Your Sacred Journey</h2>
                        <p className="text-emerald-100/70 text-xl mb-12 leading-relaxed">
                            Hajj 2026 seats are strictly limited. We prioritize personal care and premium service for every pilgrim. Start your booking today.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-5 justify-center">
                            <button
                                onClick={openBookingModal}
                                className="bg-white text-emerald-900 font-bold px-12 py-5 rounded-2xl hover:bg-emerald-50 transition-all text-xl shadow-2xl hover:-translate-y-1 active:scale-95"
                            >
                                Reserve Now
                            </button>
                            <a
                                href="tel:+919579411765"
                                className="bg-emerald-800/50 text-white font-bold px-12 py-5 rounded-2xl hover:bg-emerald-800 transition-all text-xl border border-emerald-700 backdrop-blur-sm hover:-translate-y-1 active:scale-95"
                            >
                                Speak to Expert
                            </a>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
}
