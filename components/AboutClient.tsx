"use client";

import Image from "next/image";
import FadeIn from "@/components/FadeIn";

export default function AboutClient() {
    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="bg-emerald-900 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <FadeIn>
                        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">About Bismillah Haj Tours</h1>
                        <p className="text-emerald-100 text-lg max-w-2xl mx-auto">Serving the guests of Allah with sincerity, transparency, and dedication for years.</p>
                    </FadeIn>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <FadeIn direction="right" className="relative">
                        <div className="absolute inset-0 bg-emerald-100 rounded-3xl transform rotate-3"></div>
                        <Image
                            src="/about.jpg"
                            alt="Dedicated Team at Bismillah Haj Tours"
                            width={600}
                            height={400}
                            className="relative rounded-3xl shadow-xl z-10"
                        />
                    </FadeIn>

                    <FadeIn direction="left" className="space-y-6">
                        <h2 className="text-3xl font-bold font-heading text-gray-900">Khidmat You Can Rely On</h2>
                        <p className="text-gray-600 leading-relaxed">
                            At <span className="font-bold text-emerald-700">Bismillah Haj Tours And Travels Pvt. Ltd.</span>, we understand that Hajj and Umrah are not just journeys; they are life-altering spiritual experiences. Our mission is to remove the worldly hassles from your path so your heart remains connected to the Creator.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Based in Pune, we have built a reputation for:
                        </p>
                        <ul className="space-y-4 pt-2">
                            {[
                                "Complete transparency in packages (No hidden costs)",
                                "Respectful and knowledgeable guidance",
                                "Comfortable arrangements for elders and families",
                                "Dedicated team support from departure to arrival"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </FadeIn>
                </div>

                <FadeIn delay={0.3} className="mt-24 bg-gray-50 rounded-3xl p-12 text-center">
                    <h3 className="text-2xl font-bold font-heading text-gray-900 mb-8">Leadership</h3>
                    <div className="grid md:grid-cols-2 gap-12 max-w-3xl mx-auto">
                        <div className="bg-white p-6 rounded-2xl shadow-sm">
                            <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center text-gray-400 font-bold text-xl">
                                HA
                            </div>
                            <h4 className="text-xl font-bold text-gray-900">Haji Alim Inamdar</h4>
                            <p className="text-emerald-600 text-sm font-medium uppercase tracking-wide">Director</p>
                            <p className="text-gray-500 mt-2">+91 9922 998 701</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm">
                            <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center text-gray-400 font-bold text-xl">
                                HB
                            </div>
                            <h4 className="text-xl font-bold text-gray-900">Haji A. Basit Sahab</h4>
                            <p className="text-emerald-600 text-sm font-medium uppercase tracking-wide">Managing Director</p>
                            <p className="text-gray-500 mt-2">+91 9890 024 227</p>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
}
