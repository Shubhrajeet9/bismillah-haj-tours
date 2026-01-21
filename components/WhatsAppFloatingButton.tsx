"use client";

import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { motion } from "framer-motion";

export default function WhatsAppFloatingButton() {
    const primaryNumber = "919579411765";
    const message = encodeURIComponent(
        "Assalamu Alaikum, I want to enquire about Umrah / Ramadan Umrah 2026. Please guide me."
    );

    const openBookingModal = () => {
        if (typeof window !== "undefined") {
            window.dispatchEvent(new Event("open-booking-modal"));
        }
    };

    return (
        <div className="fixed bottom-4 sm:bottom-6 right-3 sm:right-6 z-50 flex flex-col gap-2 sm:gap-4 items-end">
            {/* Request Callback - Icon Only */}
            <motion.button
                onClick={openBookingModal}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 20 }}
                className="w-10 h-10 sm:w-14 sm:h-14 bg-white rounded-full shadow-lg border border-emerald-100 flex items-center justify-center hover:scale-110 transition-transform group relative"
            >
                {/* Icon */}
                <FaPhoneAlt className="text-emerald-600 w-4 h-4 sm:w-6 sm:h-6" />

                {/* Tooltip on Hover - Hidden on mobile */}
                <span className="hidden sm:block absolute right-full mr-3 bg-white text-gray-800 px-3 py-1.5 rounded-lg text-sm font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    Request Call Back
                </span>
            </motion.button>


            {/* WhatsApp - Icon Only */}
            <motion.a
                href={`https://wa.me/${primaryNumber}?text=${message}`}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                className="w-11 h-11 sm:w-14 sm:h-14 bg-[#25D366] rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform group relative"
            >
                {/* Icon */}
                <FaWhatsapp className="text-white w-5 h-5 sm:w-8 sm:h-8" />

                {/* Tooltip on Hover - Hidden on mobile */}
                <span className="hidden sm:block absolute right-full mr-3 bg-white text-gray-800 px-3 py-1.5 rounded-lg text-sm font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    Chat on WhatsApp
                </span>
            </motion.a>
        </div>
    );
}
