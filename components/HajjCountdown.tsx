"use client";

import { useState, useEffect } from "react";
import { FaKaaba } from "react-icons/fa";

// Hajj 2026 Start Date: May 25, 2026
const HAJJ_DATE = new Date("2026-05-25T00:00:00");

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

export default function HajjCountdown() {
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);

        const calculateTimeLeft = () => {
            const now = new Date();
            const difference = HAJJ_DATE.getTime() - now.getTime();

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / (1000 * 60)) % 60),
                    seconds: Math.floor((difference / 1000) % 60),
                });
            }
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);

        return () => clearInterval(timer);
    }, []);

    if (!mounted) return null;

    return (
        <div className="fixed top-20 sm:top-24 left-3 sm:left-6 z-40">
            <div className="bg-white/90 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-lg border border-emerald-100 p-2 sm:p-3 max-w-[140px] sm:max-w-[180px]">
                {/* Header */}
                <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                        <FaKaaba className="text-emerald-700 w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    </div>
                    <div>
                        <p className="text-[8px] sm:text-[10px] font-bold text-emerald-800 uppercase tracking-wider leading-none">Hajj 2026</p>
                        <p className="text-[7px] sm:text-[8px] text-gray-500 leading-none mt-0.5">May 25, 2026</p>
                    </div>
                </div>

                {/* Countdown Grid */}
                <div className="grid grid-cols-4 gap-1">
                    {[
                        { value: timeLeft.days, label: "Days" },
                        { value: timeLeft.hours, label: "Hrs" },
                        { value: timeLeft.minutes, label: "Min" },
                        { value: timeLeft.seconds, label: "Sec" },
                    ].map((item, i) => (
                        <div key={i} className="bg-emerald-50 rounded-md sm:rounded-lg p-1 sm:p-1.5 text-center">
                            <div className="text-sm sm:text-lg font-bold text-emerald-900 leading-none">
                                {String(item.value).padStart(2, "0")}
                            </div>
                            <div className="text-[6px] sm:text-[8px] text-emerald-600 font-medium uppercase mt-0.5">
                                {item.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
