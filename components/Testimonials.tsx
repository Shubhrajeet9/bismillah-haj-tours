"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

// Mock Data
const testimonials = [
    {
        id: 1,
        name: "Haji Mohammed Ilyas",
        role: "Umrah 2023",
        content: "Alhamdulillah, the arrangements were excellent. The hotel was very close to Haram as promised, and the food was just like home. Highly updated service.",
    },
    {
        id: 2,
        name: "Mrs. Farida Shaikh",
        role: "Ramadan Umrah",
        content: "Visiting Madinah during Ramadan was a dream come true. Bismillah Tours made it so comfortable with their direct flight option and ground support.",
    },
    {
        id: 3,
        name: "Yusuf Khan",
        role: "Hajj Group",
        content: "The guidance provided by the Molana was very helpful. Every step of Ziyarat was explained beautifully. Truly a spiritual experience.",
    },
];

export default function Testimonials() {
    return (
        <section className="py-20 bg-emerald-50/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-emerald-900 mb-4">
                        Hear From Our Guests
                    </h2>
                    <div className="h-1 w-20 bg-secondary-400 mx-auto rounded-full mb-4"></div>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Real experiences from those who have journeyed with us.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, idx) => (
                        <motion.div
                            key={t.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-emerald-100/50 relative"
                        >
                            <Quote className="absolute top-6 right-6 text-emerald-100 rotate-180" size={48} />
                            <p className="text-gray-600 mb-6 relative z-10 italic">"{t.content}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-sm">
                                    {t.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-sm">{t.name}</h4>
                                    <p className="text-xs text-secondary-600 bg-secondary-50 px-2 py-0.5 rounded-full inline-block mt-1">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
