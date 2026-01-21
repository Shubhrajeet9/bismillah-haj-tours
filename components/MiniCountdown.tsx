"use client";

import { useState, useEffect } from "react";

interface MiniCountdownProps {
    targetDate: Date;
}

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

export default function MiniCountdown({ targetDate }: MiniCountdownProps) {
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
        <div className="bg-emerald-900 rounded-xl p-3 mb-4">
            <div className="flex items-center justify-between gap-2">
                <span className="text-emerald-200 text-[10px] font-bold uppercase tracking-wide">Departing in</span>
                <div className="flex gap-1.5">
                    {[
                        { value: timeLeft.days, label: "D" },
                        { value: timeLeft.hours, label: "H" },
                        { value: timeLeft.minutes, label: "M" },
                        { value: timeLeft.seconds, label: "S" },
                    ].map((item, i) => (
                        <div key={i} className="bg-white/10 rounded-md px-2 py-1 text-center min-w-[32px]">
                            <span className="text-white text-sm font-bold">{String(item.value).padStart(2, "0")}</span>
                            <span className="text-emerald-300 text-[8px] font-medium ml-0.5">{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
