"use client";

import { Calendar, Check, Plane, Clock, Hotel, Utensils, MapPin, Phone, FileCheck, Shirt, Bus, Droplet, Briefcase, Repeat, Bell, User, Car, Gift, Percent } from "lucide-react";
import HotelCard from "@/components/HotelCard";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";

export default function RegularUmrahClient() {
    const openBookingModal = () => {
        if (typeof window !== "undefined") {
            window.dispatchEvent(new Event("open-booking-modal"));
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen pb-24">
            {/* Header */}
            <div className="relative bg-[#1e293b] text-white py-12 sm:py-20 overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <FadeIn>
                        <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-sm font-semibold mb-6 border border-emerald-500/30">
                            Most Popular Choice
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold font-heading mb-4">15 Days Regular Umrah</h1>
                        <p className="text-gray-300 text-xl max-w-2xl mx-auto">Affordable, comfortable, and complete. The perfect balance for your spiritual journey.</p>
                    </FadeIn>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
                {/* Main Info Card */}
                <FadeIn delay={0.2} className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 mb-12">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="bg-emerald-100 p-3 rounded-xl text-emerald-700">
                                    <Clock size={28} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 uppercase tracking-wide font-bold">Duration</p>
                                    <p className="text-xl font-bold text-gray-900">15 Days</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="bg-emerald-100 p-3 rounded-xl text-emerald-700">
                                    <Plane size={28} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 uppercase tracking-wide font-bold">Flight</p>
                                    <p className="text-xl font-bold text-gray-900">Flight Included</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="bg-emerald-100 p-3 rounded-xl text-emerald-700">
                                    <Calendar size={28} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 uppercase tracking-wide font-bold">Departures</p>
                                    <p className="text-xl font-bold text-gray-900">Flexible (2025)</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-emerald-50 rounded-2xl p-8 text-center border border-emerald-100">
                            <p className="text-emerald-600 font-bold uppercase tracking-widest text-sm mb-2">Best Value Price</p>
                            <div className="text-5xl font-bold text-emerald-900 mb-2">₹84,999<span className="text-2xl align-top">*</span></div>
                            <p className="text-gray-500 text-sm mb-6">per person / all inclusive</p>
                            <button
                                onClick={openBookingModal}
                                className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
                            >
                                Book Your Seat
                            </button>
                        </div>
                    </div>
                </FadeIn>

                {/* Accommodations */}
                <FadeIn delay={0.3}>
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 border-l-4 border-emerald-500 pl-4">Accommodation Details</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
                        <HotelCard
                            name="Standard Hotel Makkah"
                            location="Makkah"
                            distance="600-750 meters from Haram"
                            rating={3}
                            imageSrc="/hotels/jada.png" // Placeholder, reusing existing
                            features={["Walking Distance", "AC Rooms", "Attached Bath"]}
                        />
                        <HotelCard
                            name="Standard Hotel Madinah"
                            location="Madinah"
                            distance="150-250 meters from Masjid-e-Nabawi"
                            rating={3}
                            imageSrc="/hotels/hayah-plaza.jpg" // Placeholder
                            features={["Very Close", "Comfortable Stay", "WiFi"]}
                        />
                    </div>
                </FadeIn>

                <FadeIn delay={0.4} className="space-y-16">
                    {/* INCLUSIONS */}
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-8 border-l-4 border-emerald-500 pl-4">Package Inclusions</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
                            {[
                                { icon: <FileCheck strokeWidth={1.5} />, label: "Hajj Visa" },
                                { icon: <Plane strokeWidth={1.5} />, label: "Ticket" },
                                { icon: <Hotel strokeWidth={1.5} />, label: "Stay" },
                                { icon: <Utensils strokeWidth={1.5} />, label: "Meals" },
                                { icon: <Shirt strokeWidth={1.5} />, label: "Laundry" },
                                { icon: <Bus strokeWidth={1.5} />, label: "Transport" },
                                { icon: <Droplet strokeWidth={1.5} />, label: "Zam Zam" },
                                { icon: <MapPin strokeWidth={1.5} />, label: "Ziyarat" },
                            ].map((item, i) => (
                                <div key={i} className="flex flex-col items-center text-center gap-3 group">
                                    <div className="w-16 h-16 rounded-full border-2 border-emerald-100 flex items-center justify-center text-emerald-600 bg-white shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                                        <div className="scale-125">{item.icon}</div>
                                    </div>
                                    <span className="text-xs font-bold text-gray-900 uppercase tracking-wider">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* EXCLUSIONS */}
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-8 border-l-4 border-emerald-500 pl-4">Package Exclusions</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 text-center">
                            {[
                                { icon: <Briefcase strokeWidth={1.5} />, label: "Excess Baggage" },
                                { icon: <Repeat strokeWidth={1.5} />, label: "Tawaf-e-Ziyarat" },
                                { icon: <Bell strokeWidth={1.5} />, label: "Room Service" },
                                { icon: <User strokeWidth={1.5} />, label: "Porter Services" },
                                { icon: <Car strokeWidth={1.5} />, label: "Individual Transfer" },
                                { icon: <Gift strokeWidth={1.5} />, label: "Qurbani" },
                                { icon: <Percent strokeWidth={1.5} />, label: "GST & TCS" },
                            ].map((item, i) => (
                                <div key={i} className="flex flex-col items-center text-center gap-3 overflow-hidden">
                                    <div className="w-16 h-16 rounded-full border-2 border-red-50 flex items-center justify-center text-red-300 bg-white shadow-sm">
                                        <div className="scale-125">{item.icon}</div>
                                    </div>
                                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider text-center">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
}
