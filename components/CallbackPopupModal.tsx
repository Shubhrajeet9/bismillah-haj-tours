"use client";

import { useState, useEffect } from "react";
import { X, Phone, Calendar, User, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GOOGLE_SCRIPT_URL } from "@/lib/constants";

const TRAVEL_TYPES = ["Umrah", "Hajj", "Ramadan Umrah"];
const CALL_TIMES = ["Morning (9am - 12pm)", "Afternoon (1pm - 5pm)", "Evening (6pm - 9pm)"];

export default function CallbackPopupModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const [isSubmitting, setIsSubmitting] = useState(false);



    // Listen for custom trigger event from other components
    useEffect(() => {
        const handleOpenEvent = () => setIsOpen(true);
        window.addEventListener("open-booking-modal", handleOpenEvent);
        return () => window.removeEventListener("open-booking-modal", handleOpenEvent);
    }, []);

    // Show popup after 5 seconds automatically, or keep it manageable manually
    useEffect(() => {
        const timer = setTimeout(() => {
            const hasSeen = sessionStorage.getItem("hasSeenPopup");
            if (!hasSeen) {
                setIsOpen(true);
                sessionStorage.setItem("hasSeenPopup", "true");
            }
        }, 5000);
        return () => clearTimeout(timer);
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        const form = e.currentTarget;
        const formData = new FormData(form);
        const data = new URLSearchParams();

        // Append all form fields to URLSearchParams
        formData.forEach((value, key) => {
            data.append(key, value.toString());
        });

        try {
            if (GOOGLE_SCRIPT_URL) {
                await fetch(GOOGLE_SCRIPT_URL, {
                    method: "POST",
                    body: data,
                });
            } else {
                // Simulate delay if no URL set
                await new Promise(resolve => setTimeout(resolve, 1000));
                console.log("No GOOGLE_SCRIPT_URL provided. simulation only.");
            }

            setIsSubmitted(true);
            setTimeout(() => {
                setIsOpen(false);
                setIsSubmitted(false);
            }, 3000);
        } catch (error) {
            console.error("Error submitting form", error);
            alert("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            {/* Trigger button removed as it is now handled by WhatsAppFloatingButton */}

            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                        />

                        {/* Modal */}
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
                        >
                            {/* Header */}
                            <div className="bg-emerald-600 p-6 text-white text-center relative">
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="absolute top-4 right-4 text-emerald-100 hover:text-white transition-colors"
                                >
                                    <X size={24} />
                                </button>
                                <h3 className="text-2xl font-bold font-heading mb-1">Request a Call Back</h3>
                                <p className="text-emerald-100 text-sm">We'll guide you through your spiritual journey.</p>
                            </div>

                            {/* Body */}
                            <div className="p-4 sm:p-6">
                                {isSubmitted ? (
                                    <div className="text-center py-10">
                                        <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                                            <span className="text-3xl">✅</span>
                                        </div>
                                        <h4 className="text-xl font-bold text-gray-800 mb-2">JazakAllah Khair!</h4>
                                        <p className="text-gray-600">Our team will contact you soon InshaAllah.</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-gray-500 uppercase">Full Name</label>
                                            <div className="relative">
                                                <User className="absolute left-3 top-3 text-gray-400" size={18} />
                                                <input
                                                    type="text"
                                                    name="name"
                                                    required
                                                    placeholder="Your Name"
                                                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-gray-500 uppercase">Mobile Number</label>
                                            <div className="relative">
                                                <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    required
                                                    placeholder="+91 XXXXX XXXXX"
                                                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-gray-500 uppercase">Package Interest</label>
                                            <select name="interest" className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none bg-white">
                                                <option value="General Inquiry">General Inquiry</option>
                                                <option value="Ramadan Umrah 2026">Ramadan Umrah 2026 (Premium)</option>
                                                <option value="Umrah Khidmat Offer">Umrah Khidmat Offer (Special)</option>
                                                <option value="15 Days Regular">15 Days Regular</option>
                                                <option value="Haj">Haj Waiting List</option>
                                            </select>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-1">
                                                <label className="text-xs font-semibold text-gray-500 uppercase">Travelers</label>
                                                <div className="relative">
                                                    <User className="absolute left-3 top-3 text-gray-400" size={18} />
                                                    <input
                                                        type="number"
                                                        name="travelers"
                                                        min="1"
                                                        placeholder="Pax"
                                                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-xs font-semibold text-gray-500 uppercase">Preferred Time</label>
                                                <select name="preferred_time" className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none bg-white">
                                                    {CALL_TIMES.map(time => (
                                                        <option key={time} value={time}>{time.split(' ')[0]}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-gray-500 uppercase">Message (Optional)</label>
                                            <div className="relative">
                                                <MessageSquare className="absolute left-3 top-3 text-gray-400" size={18} />
                                                <textarea
                                                    name="message"
                                                    rows={2}
                                                    placeholder="Any specific questions?"
                                                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none"
                                                ></textarea>
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-emerald-200 transition-all transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                                        >
                                            {isSubmitting ? "Sending..." : "Request Call Back"}
                                        </button>


                                        <p className="text-xs text-center text-gray-400 mt-2">
                                            We respect your privacy. No spam.
                                        </p>
                                    </form>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
