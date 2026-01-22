"use client";

import Link from "next/link";
import { ArrowRight, Gift, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function SpecialOfferBanner() {
    return (
        <section className="relative w-full py-12 sm:py-20 px-4 overflow-hidden bg-[#064e3b]">
            {/* Clean Deep Green Background with subtle gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 to-[#064e3b]"></div>

            {/* Very subtle noise/texture for premium feel */}
            <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">

                    {/* Left Content - Typography Focus */}
                    <div className="flex-1 text-center lg:text-left space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-sm">

                            <span className="text-emerald-50 font-bold tracking-wider text-xs uppercase">Limited Time Group Offer</span>
                        </div>

                        <h2 className="text-5xl md:text-7xl font-extrabold font-heading text-white leading-tight tracking-tight">
                            Pay for <span className="text-emerald-200">20 Umrah</span>, <br />
                            {/* Glowing text effect for high impact */}
                            <span className="relative inline-block mt-2 text-yellow-400 drop-shadow-[0_0_35px_rgba(250,204,21,0.4)]">
                                Get 1 Umrah FREE!
                            </span>
                        </h2>

                        <p className="text-emerald-100/90 text-xl max-w-lg mx-auto lg:mx-0 font-medium leading-relaxed">
                            Gather your loved ones. Organize a group of 20 and the 21st seat is <span className="text-white font-bold underline decoration-yellow-400/50 underline-offset-4">on us</span>.
                        </p>
                    </div>

                    {/* Right Card - Clean White Pop */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="relative w-full max-w-[400px]"
                    >
                        {/* Soft Glow behind card */}
                        <div className="absolute -inset-4 bg-emerald-500/20 rounded-[2.5rem] blur-xl"></div>

                        <div className="relative bg-white rounded-[2rem] p-8 text-center shadow-2xl border border-gray-100">
                            <div className="w-20 h-20 bg-amber-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-amber-500/30 transform -rotate-3">
                                <Gift size={40} />
                            </div>

                            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-2">Package Starting From</p>

                            <div className="flex items-baseline justify-center gap-1 mb-8">
                                <span className="text-3xl font-bold text-gray-400">₹</span>
                                <span className="text-6xl font-black text-gray-900 tracking-tighter">95,000</span>
                                <span className="text-xl font-bold text-gray-400 ml-1">*</span>
                            </div>

                            <Link
                                href="/umrah-khidmat-offer"
                                className="block w-full bg-[#00a884] hover:bg-[#008f70] text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
                            >
                                Claim This Offer
                                <ArrowRight size={20} />
                            </Link>

                            <p className="text-[10px] text-gray-400 mt-4 font-semibold uppercase tracking-wide">Valid for Nov 2025 Departures</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
