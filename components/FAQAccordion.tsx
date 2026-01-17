"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import clsx from "clsx";

const faqs = [
    {
        question: "Do you provide direct flights from Pune?",
        answer: "Yes, we prioritize direct flights from Pune (or Mumbai with AC bus drop) to Jeddah/Madinah to ensure maximum comfort for our pilgrims.",
    },
    {
        question: "Is food included in the package?",
        answer: "Absolutely. We provide 3 times daily buffet meals including Indian cuisine, ensuring you get the taste of home while on your spiritual journey.",
    },
    {
        question: "How far are the hotels from Haram?",
        answer: "Our standard packages typically feature hotels within 400-800 meters. For our Premium Ramadan packages, we select hotels as close as possible (e.g., 750m in Makkah, 150m-200m in Madinah Markaziya).",
    },
    {
        question: "Do you provide Ziyarat tours?",
        answer: "Yes, complete Ziyarat of Makkah and Madinah is included in all our packages, accompanied by an experienced religious guide.",
    },
    {
        question: "What happens if I need medical assistance?",
        answer: "Our team is available 24/7. We assist with local medical facilities and have support staff on ground to help with any emergencies.",
    },
];

export default function FAQAccordion() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-20 bg-white">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-heading text-emerald-900">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-gray-500 mt-2">Common queries about our Umrah & Hajj services.</p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                        <div
                            key={idx}
                            className={clsx(
                                "border rounded-xl transition-colors duration-300",
                                openIndex === idx ? "border-emerald-200 bg-emerald-50/30" : "border-gray-200 bg-white hover:border-emerald-100"
                            )}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                                className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                            >
                                <span className={clsx("font-medium text-lg", openIndex === idx ? "text-emerald-800" : "text-gray-700")}>
                                    {faq.question}
                                </span>
                                <span className={clsx("ml-4 p-1 rounded-full", openIndex === idx ? "bg-emerald-100 text-emerald-600" : "bg-gray-100 text-gray-500")}>
                                    {openIndex === idx ? <Minus size={18} /> : <Plus size={18} />}
                                </span>
                            </button>

                            <AnimatePresence>
                                {openIndex === idx && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="p-5 pt-0 text-gray-600 leading-relaxed border-t border-emerald-100/50 mt-2">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
