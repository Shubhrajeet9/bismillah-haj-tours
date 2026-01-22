"use client";

import { Calendar, Check, Plane, Clock, Hotel, Utensils, Award, Loader2, AlertCircle, FileCheck, Briefcase, Bus, MapPin, Shirt, Droplet, Repeat, Bell, User, Car, Gift, Percent } from "lucide-react";
import HotelCard from "@/components/HotelCard";
import Image from "next/image";
import { useState, useEffect } from "react";
import { GOOGLE_SHEET_CSV_URL } from "@/lib/constants";
import FadeIn from "@/components/FadeIn";
import PackageCountdown from "@/components/PackageCountdown";

type Package = {
    id: string;
    name: string;
    duration: string;
    price: string;
    flight: string;
    hotel_makkah: string;
    hotel_madinah: string;
    features: string[];
    image_url: string;
};

export default function RamadanClient() {
    const [packages, setPackages] = useState<Package[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Using dynamic CSV data source from Google Sheets if available
    const DATA_URL = GOOGLE_SHEET_CSV_URL || ("/data/packages.csv?t=" + new Date().getTime());

    useEffect(() => {
        async function fetchPackages() {
            try {
                const response = await fetch(DATA_URL);
                if (!response.ok) throw new Error("Failed to fetch packages");
                const text = await response.text();
                const data = parseCSV(text);
                setPackages(data);
            } catch (err) {
                console.error(err);
                setError("Unable to load additional packages.");
            } finally {
                setLoading(false);
            }
        }
        fetchPackages();
    }, []);

    const parseCSV = (csvText: string): Package[] => {
        const lines = csvText.split("\n").map(l => l.trim()).filter(l => l);
        if (lines.length === 0) return [];

        const parseLine = (text: string) => {
            const result = [];
            let start = 0;
            let inQuotes = false;
            for (let i = 0; i < text.length; i++) {
                if (text[i] === '"') {
                    inQuotes = !inQuotes;
                } else if (text[i] === ',' && !inQuotes) {
                    let value = text.substring(start, i).trim();
                    if (value.startsWith('"') && value.endsWith('"')) {
                        value = value.substring(1, value.length - 1);
                    }
                    value = value.replace(/""/g, '"');
                    result.push(value);
                    start = i + 1;
                }
            }
            let lastValue = text.substring(start).trim();
            if (lastValue.startsWith('"') && lastValue.endsWith('"')) {
                lastValue = lastValue.substring(1, lastValue.length - 1);
            }
            lastValue = lastValue.replace(/""/g, '"');
            result.push(lastValue);
            return result;
        };

        let headerRowIndex = -1;
        let headers: string[] = [];

        for (let i = 0; i < lines.length; i++) {
            const row = parseLine(lines[i]);
            if (row.includes('id') && row.includes('name')) {
                headerRowIndex = i;
                headers = row;
                break;
            }
        }

        if (headerRowIndex === -1) return [];

        const colMap: Record<string, number> = {};
        headers.forEach((h, i) => {
            if (h) colMap[h.trim()] = i;
        });

        return lines.slice(headerRowIndex + 1).map((line) => {
            const row = parseLine(line);
            const getVal = (key: string) => {
                const idx = colMap[key];
                return (idx !== undefined && row[idx]) ? row[idx] : "";
            };

            if (row.every(cell => !cell)) return null;

            return {
                id: getVal('id') || `pkg_${Math.random()}`,
                name: getVal('name') || "Untitled Package",
                duration: getVal('duration'),
                price: getVal('price') || "Contact for Price",
                flight: getVal('flight'),
                hotel_makkah: getVal('hotel_makkah'),
                hotel_madinah: getVal('hotel_madinah'),
                features: getVal('features') ? getVal('features').split(";").map(f => f.trim()) : [],
                image_url: (getVal('image_url') && (getVal('image_url').startsWith('/') || getVal('image_url').startsWith('http')))
                    ? getVal('image_url')
                    : "/kaaba-hero.png"
            };
        }).filter((pkg): pkg is Package => pkg !== null);
    };

    const openBookingModal = () => {
        if (typeof window !== "undefined") {
            window.dispatchEvent(new Event("open-booking-modal"));
        }
    };

    return (
        <div className="bg-emerald-50/20 min-h-screen pb-24">
            {/* Header */}
            <div className="relative bg-emerald-900 text-white py-24 overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <FadeIn>
                        <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-800 text-emerald-200 text-sm font-semibold mb-6 border border-emerald-700 animate-pulse">
                            Bookings Open Now
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold font-heading mb-4">Ramadan Umrah 2026</h1>
                        <p className="text-emerald-100 text-xl max-w-2xl mx-auto">Experience the blessed month in the holy lands. Full month package with premium services.</p>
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
                                    <Calendar size={28} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 uppercase tracking-wide font-bold">Departure Date</p>
                                    <p className="text-xl font-bold text-gray-900">16th February 2026</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="bg-emerald-100 p-3 rounded-xl text-emerald-700">
                                    <Clock size={28} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 uppercase tracking-wide font-bold">Duration</p>
                                    <p className="text-xl font-bold text-gray-900">Full Ramadan Month</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="bg-emerald-100 p-3 rounded-xl text-emerald-700">
                                    <Plane size={28} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 uppercase tracking-wide font-bold">Flight Type</p>
                                    <p className="text-xl font-bold text-gray-900">Flight Included</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-emerald-50 rounded-2xl p-8 text-center border border-emerald-100">
                            <p className="text-emerald-600 font-bold uppercase tracking-widest text-sm mb-2">Package Price</p>
                            <div className="text-5xl font-bold text-emerald-900 mb-2">₹1,70,000<span className="text-2xl align-top">*</span></div>
                            <p className="text-gray-500 text-sm mb-6">per person / all inclusive</p>
                            <button
                                onClick={openBookingModal}
                                className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
                            >
                                Reserve Your Seat
                            </button>
                            <p className="text-xs text-center text-gray-400 mt-3">Limited seats available. Terms apply.</p>
                        </div>
                    </div>
                </FadeIn>

                {/* Countdown Section */}
                <FadeIn delay={0.3} className="mb-12">
                    <PackageCountdown
                        targetDate={new Date("2026-02-16T00:00:00")}
                        title="Ramadan Umrah 2026"
                        subtitle="Departure: February 16, 2026"
                    />
                </FadeIn>

                {/* Highlights Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {[
                        "Full Ramadan Stay",
                        "Eid Celebration in Madinah",
                        "Departure Before Ramadan",
                        "Complete Ziyarat Program",
                        "Professional Religious Guide"
                    ].map((item, i) => (
                        <FadeIn key={i} delay={0.1 * i} className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                            <div className="bg-green-100 text-green-600 rounded-full p-1">
                                <Check size={16} strokeWidth={3} />
                            </div>
                            <span className="font-medium text-gray-700">{item}</span>
                        </FadeIn>
                    ))}
                </div>

                {/* Accommodations */}
                <FadeIn className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 border-l-4 border-emerald-500 pl-4">Premium Accommodation</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <HotelCard
                            name="Manar Al Misk"
                            location="Makkah"
                            distance="Approx. 750 meters from Haram"
                            rating={4}
                            imageSrc="/hotels/manart Al misk.jpg"
                            features={["Shuttle Service", "Attached Bath", "AC Rooms"]}
                        />
                        <HotelCard
                            name="Markaziya Hotel"
                            location="Madinah"
                            distance="Approx. 1250 meters from Masjid-e-Nabawi"
                            rating={3}
                            imageSrc="/hotels/Markazia.jpg"
                            features={["Central Location", "Indian Food", "WiFi"]}
                        />
                    </div>
                </FadeIn>

                {/* Inclusions & Exclusions */}
                <FadeIn className="mb-16">
                    {/* INCLUSIONS */}
                    <div className="mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-8 uppercase font-heading text-left">Inclusion</h2>
                        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-6 text-left">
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
                                <div key={i} className="flex flex-col items-start gap-3 group">
                                    <div className="w-16 h-16 rounded-full border-2 border-gray-800 flex items-center justify-center text-gray-800 group-hover:bg-gray-800 group-hover:text-white transition-all duration-300">
                                        <div className="scale-125">{item.icon}</div>
                                    </div>
                                    <span className="text-sm font-bold text-emerald-900 leading-tight">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* EXCLUSIONS */}
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-8 uppercase font-heading text-left">Exclusion</h2>
                        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 text-left">
                            {[
                                { icon: <Briefcase strokeWidth={1.5} />, label: "Excess Baggage" },
                                { icon: <Repeat strokeWidth={1.5} />, label: "Tawaf-e-Ziyarat" },
                                { icon: <Bell strokeWidth={1.5} />, label: "Room Service" },
                                { icon: <User strokeWidth={1.5} />, label: "Porter Services" },
                                { icon: <Car strokeWidth={1.5} />, label: "Individual Transfer" },
                                { icon: <Gift strokeWidth={1.5} />, label: "Qurbani" },
                                { icon: <Percent strokeWidth={1.5} />, label: "GST & TCS" },
                            ].map((item, i) => (
                                <div key={i} className="flex flex-col items-start gap-3 group">
                                    <div className="w-16 h-16 rounded-full border-2 border-gray-800 flex items-center justify-center text-gray-800 group-hover:bg-gray-800 group-hover:text-white transition-all duration-300">
                                        <div className="scale-125">{item.icon}</div>
                                    </div>
                                    <span className="text-sm font-bold text-emerald-900 leading-tight">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </FadeIn>

                {/* Other Packages Section */}
                <FadeIn className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 border-l-4 border-emerald-500 pl-4">More Available Packages</h2>
                    {loading ? (
                        <section className="relative min-h-[40vh] py-20 sm:py-32 flex items-center justify-center overflow-hidden">
                            <Loader2 className="animate-spin text-emerald-600" size={32} />
                        </section>
                    ) : error ? (
                        <div className="bg-red-50 p-6 rounded-xl text-center text-red-600 flex flex-col items-center gap-2">
                            <AlertCircle size={32} />
                            <p>{error}</p>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {packages.map((pkg) => (
                                <div key={pkg.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group flex flex-col">
                                    <div className="relative h-56 bg-gray-200 overflow-hidden">
                                        <Image
                                            src={pkg.image_url}
                                            alt={pkg.name}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                    </div>

                                    <div className="p-6 flex flex-col flex-grow">
                                        <div className="mb-4">
                                            <div className="text-sm text-emerald-600 font-semibold uppercase tracking-wider mb-1">
                                                {pkg.duration}
                                            </div>
                                            <h3 className="text-2xl font-bold text-gray-900 font-heading leading-tight">{pkg.name}</h3>
                                        </div>

                                        <div className="space-y-3 mb-6 flex-grow">
                                            <div className="flex items-center gap-3 text-gray-600 text-sm">
                                                <Plane size={18} className="text-emerald-500 shrink-0" />
                                                <span>{pkg.flight}</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-gray-600 text-sm">
                                                <Hotel size={18} className="text-emerald-500 shrink-0" />
                                                <div>
                                                    <span className="font-semibold">Makkah:</span> {pkg.hotel_makkah}
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3 text-gray-600 text-sm">
                                                <Hotel size={18} className="text-emerald-500 shrink-0" />
                                                <div>
                                                    <span className="font-semibold">Madinah:</span> {pkg.hotel_madinah}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="border-t border-gray-100 pt-4 mb-4">
                                            <div className="flex flex-wrap gap-2">
                                                {pkg.features.map((feature, i) => (
                                                    <span key={i} className="bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-md font-medium flex items-center gap-1">
                                                        <Check size={12} /> {feature}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="mb-6">
                                            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-1">Starting from</p>
                                            <div className="flex items-baseline gap-1">
                                                <span className="text-2xl font-black text-emerald-900 tracking-tight">{pkg.price}</span>
                                                <span className="text-xs text-gray-400 font-bold">*</span>
                                            </div>
                                        </div>

                                        <button
                                            onClick={openBookingModal}
                                            className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200 active:scale-[0.98]"
                                        >
                                            Book This Package
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </FadeIn>
            </div>
        </div>
    );
}
