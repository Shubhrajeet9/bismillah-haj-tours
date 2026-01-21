"use client";

import { useState, useEffect } from "react";
import { FaKaaba } from "react-icons/fa";

interface CountdownProps {
    targetDate: Date;
    title: string;
    subtitle?: string;
}

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

export default function PackageCountdown({ targetDate, title, subtitle }: CountdownProps) {
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);

        const calculateTimeLeft = () => {
            const now = new Date();
            const difference = targetDate.getTime() - now.getTime();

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
    }, [targetDate]);

    if (!mounted) return null;

    return (
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8">
                {/* Left Side - Title */}
                <div className="flex items-center gap-3 sm:gap-4 text-center md:text-left">
                    <div className="w-10 h-10 sm:w-14 sm:h-14 bg-white/10 rounded-xl sm:rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/20">
                        <FaKaaba className="text-emerald-200 w-5 h-5 sm:w-7 sm:h-7" />
                    </div>
                    <div>
                        <h3 className="text-lg sm:text-xl md:text-2xl font-bold font-heading">{title}</h3>
                        {subtitle && <p className="text-emerald-200 text-xs sm:text-sm">{subtitle}</p>}
                    </div>
                </div>

                {/* Right Side - Countdown */}
                <div className="flex gap-2 sm:gap-3 md:gap-4">
                    {[
                        { value: timeLeft.days, label: "Days" },
                        { value: timeLeft.hours, label: "Hours" },
                        { value: timeLeft.minutes, label: "Mins" },
                        { value: timeLeft.seconds, label: "Secs" },
                    ].map((item, i) => (
                        <div key={i} className="bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl p-2 sm:p-3 md:p-4 text-center min-w-[50px] sm:min-w-[60px] md:min-w-[70px] border border-white/10">
                            <div className="text-xl sm:text-2xl md:text-3xl font-bold leading-none">
                                {String(item.value).padStart(2, "0")}
                            </div>
                            <div className="text-[9px] sm:text-[10px] md:text-xs text-emerald-200 font-medium uppercase mt-1">
                                {item.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
