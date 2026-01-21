"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface FadeInProps {
    children: React.ReactNode;
    delay?: number;
    direction?: "up" | "down" | "left" | "right" | "none";
    className?: string;
    duration?: number;
    fullWidth?: boolean;
}

export default function FadeIn({
    children,
    delay = 0,
    direction = "up",
    className = "",
    duration = 0.5,
    fullWidth = false
}: FadeInProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

    const getHiddenVariant = () => {
        switch (direction) {
            case "up": return { opacity: 0, y: 40 };
            case "down": return { opacity: 0, y: -40 };
            case "left": return { opacity: 0, x: 40 };
            case "right": return { opacity: 0, x: -40 };
            case "none": return { opacity: 0 };
            default: return { opacity: 0, y: 40 };
        }
    };

    const getVisibleVariant = () => {
        switch (direction) {
            case "up":
            case "down": return { opacity: 1, y: 0 };
            case "left":
            case "right": return { opacity: 1, x: 0 };
            case "none": return { opacity: 1 };
            default: return { opacity: 1, y: 0 };
        }
    };

    return (
        <motion.div
            ref={ref}
            initial={getHiddenVariant()}
            animate={isInView ? getVisibleVariant() : getHiddenVariant()}
            transition={{
                duration: duration,
                delay: delay,
                ease: [0.21, 0.47, 0.32, 0.98]
            }}
            className={`${fullWidth ? "w-full" : ""} ${className}`}
        >
            {children}
        </motion.div>
    );
}
