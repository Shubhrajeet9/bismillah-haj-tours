"use client";

import { Plane, CalendarCheck, Tag, ArrowRight, Sparkles, Gift, FileCheck, Hotel, Utensils, Shirt, Bus, Droplet, MapPin, Briefcase, Bell, User, Car, Repeat, Percent } from "lucide-react";
import HotelCard from "@/components/HotelCard";
import FadeIn from "@/components/FadeIn";

export default function KhidmatClient() {
    const openBookingModal = () => {
        if (typeof window !== "undefined") {
            window.dispatchEvent(new Event("open-booking-modal"));
        }
    };

    return (
        <div className="bg-white min-h-screen">
            {/* Premium Header Section */}
            <div className="relative bg-[#064e3b] text-white py-12 sm:py-20 overflow-hidden">
                {/* Background Effects */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 to-[#064e3b]"></div>
                <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-400/10 rounded-full blur-[100px] transform translate-x-1/2 -translate-y-1/2"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                        <FadeIn className="space-y-6 flex-1 text-center md:text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-sm self-center md:self-start">
                                <Sparkles size={16} className="text-yellow-400" />
                                <span className="text-emerald-50 font-bold tracking-wider text-xs uppercase">Limited Time Group Offer</span>
                            </div>

                            <h1 className="text-4xl md:text-6xl font-extrabold font-heading leading-tight">
                                Umrah Khidmat Offer<br />
                                <span className="text-emerald-200 text-3xl md:text-4xl font-normal block mt-2">Special group rates with premium service</span>
                            </h1>
                        </FadeIn>

                        {/* Offer Badge/Card */}
                        <FadeIn delay={0.2} direction="left" className="relative bg-white text-center p-8 rounded-[2rem] shadow-2xl border border-gray-100 max-w-sm w-full transform rotate-1 hover:rotate-0 transition-transform duration-500 text-gray-900">
                            {/* Soft Glow behind card */}
                            <div className="absolute -inset-4 bg-emerald-500/20 rounded-[2.5rem] blur-xl -z-10"></div>

                            <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-amber-500/30">
                                <Gift size={32} />
                            </div>

                            <h3 className="text-gray-900 font-black text-2xl uppercase tracking-tight mb-1">Group Special</h3>
                            <div className="my-4 space-y-1">
                                <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">Pay for 20 Umrah</p>
                                <p className="text-3xl font-black text-emerald-600 drop-shadow-sm">GET 1 FREE</p>
                            </div>
                            <p className="text-xs text-gray-400 font-medium">Perfect for families & communities</p>
                        </FadeIn>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Flight & Dates */}
                <FadeIn delay={0.3} className="bg-gray-50 rounded-3xl p-8 mb-16 border border-gray-100">
                    <div className="flex flex-col md:flex-row gap-8 items-center border-b border-gray-200 pb-8 mb-8">
                        <div className="flex items-center gap-4">
                            <div className="bg-white p-4 rounded-full shadow-sm">
                                <Plane size={32} className="text-emerald-600" />
                            </div>
                            <div>
                                <p className="text-gray-500 text-sm">Airline Partner</p>
                                <h3 className="text-2xl font-bold text-gray-900">Saudi Airlines</h3>
                            </div>
                        </div>
                        <div className="hidden md:block h-12 w-px bg-gray-200"></div>
                        <div className="flex-1">
                            <p className="text-gray-500 text-sm mb-2">Available Departure Dates (2025)</p>
                            <div className="flex flex-wrap gap-3">
                                {["10 Nov", "16 Nov", "20 Nov"].map((date, i) => (
                                    <div key={i} className="bg-white border border-gray-200 px-5 py-3 rounded-xl font-bold text-gray-800 shadow-sm flex items-center gap-2">
                                        <CalendarCheck size={18} className="text-emerald-500" /> {date}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-4">
                            <div className="text-gray-400 line-through text-sm">
                                Market Rate: ₹1,15,000*
                            </div>
                            <div className="bg-emerald-600 text-white px-6 py-2 rounded-xl shadow-lg font-bold">
                                Offer Price: ₹95,000*
                            </div>
                        </div>
                    </div>

                    <div className="space-y-16">
                        {/* INCLUSIONS */}
                        <FadeIn delay={0.4}>
                            <h2 className="text-2xl font-bold text-gray-900 mb-8 uppercase font-heading">Inclusion</h2>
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
                                    <div key={i} className="flex flex-col items-center text-center gap-3">
                                        <div className="w-16 h-16 rounded-full border-2 border-gray-800 flex items-center justify-center text-gray-800 bg-white shadow-sm">
                                            <div className="scale-125">{item.icon}</div>
                                        </div>
                                        <span className="text-xs font-bold text-gray-900 uppercase tracking-wider">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </FadeIn>

                        {/* EXCLUSIONS */}
                        <FadeIn delay={0.5}>
                            <h2 className="text-2xl font-bold text-gray-900 mb-8 uppercase font-heading">Exclusion</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
                                {[
                                    { icon: <Briefcase strokeWidth={1.5} />, label: "Excess Baggage" },
                                    { icon: <Repeat strokeWidth={1.5} />, label: "Tawaf-e-Ziyarat" },
                                    { icon: <Bell strokeWidth={1.5} />, label: "Room Service" },
                                    { icon: <User strokeWidth={1.5} />, label: "Porter Services" },
                                    { icon: <Car strokeWidth={1.5} />, label: "Individual Transfer" },
                                    { icon: <Gift strokeWidth={1.5} />, label: "Qurbani" },
                                    { icon: <Percent strokeWidth={1.5} />, label: "GST & TCS" },
                                ].map((item, i) => (
                                    <div key={i} className="flex flex-col items-center text-center gap-3">
                                        <div className="w-16 h-16 rounded-full border-2 border-red-200 flex items-center justify-center text-red-400 bg-white shadow-sm">
                                            <div className="scale-125">{item.icon}</div>
                                        </div>
                                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider text-center">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </FadeIn>
                    </div>
                </FadeIn>

                {/* Hotels */}
                <FadeIn delay={0.6}>
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Offer Hotels</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                        <HotelCard
                            name="Jada Ajjayd"
                            location="Makkah"
                            distance="400 mtr from Haram"
                            rating={4}
                            imageSrc="/hotels/jada.png"
                            features={["Walking Distance", "Buffet", "City View"]}
                        />
                        <HotelCard
                            name="Haya Plaza (or similar)"
                            location="Madinah"
                            distance="200 mtr from Haram"
                            rating={4}
                            imageSrc="/hotels/hayah-plaza.jpg"
                            features={["Very Close", "Comfortable Stay", "WiFi"]}
                        />
                    </div>
                </FadeIn>

                <div className="text-center">
                    <button
                        onClick={openBookingModal}
                        className="bg-emerald-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-emerald-700 transition-colors"
                    >
                        Book This Offer Now
                    </button>
                </div>
            </div>
        </div>
    );
}


