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
        <div className="bg-emerald-950 rounded-xl p-2.5 mb-4 shadow-inner">
            <div className="flex items-center justify-between gap-1">
                <div className="flex flex-col leading-tight">
                    <span className="text-emerald-400 text-[8px] font-black uppercase tracking-tighter">Departing</span>
                    <span className="text-white text-[10px] font-black uppercase tracking-tighter">In</span>
                </div>
                <div className="flex gap-1">
                    {[
                        { value: timeLeft.days, label: "D" },
                        { value: timeLeft.hours, label: "H" },
                        { value: timeLeft.minutes, label: "M" },
                        { value: timeLeft.seconds, label: "S" },
                    ].map((item, i) => (
                        <div key={i} className="bg-white/10 rounded-lg px-1.5 py-1 text-center min-w-[34px] flex flex-col items-center justify-center border border-white/5">
                            <div className="flex items-baseline gap-0.5">
                                <span className="text-white text-base font-black tabular-nums">{String(item.value).padStart(2, "0")}</span>
                                <span className="text-emerald-400 text-[8px] font-bold">{item.label}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
