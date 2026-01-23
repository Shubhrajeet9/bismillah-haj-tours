"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HajjGallery() {
    return (
        <section id="gallery" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold font-heading text-emerald-900 mb-4">
                        Glimpses of the Sacred Journey
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Immerse yourself in the spiritual atmosphere of Makkah and Madinah.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-3 md:grid-rows-2 gap-4 min-h-[400px] h-auto md:h-[600px]">
                    {[
                        {
                            type: "video",
                            src: "/videos/reel.mp4",
                            alt: "Journey of a Lifetime",
                            span: "col-span-1 row-span-2",
                        },
                        {
                            type: "image",
                            src: "/hotels/hayah-plaza.jpg",
                            alt: "Premium Accommodation",
                            span: "col-span-2 row-span-2",
                        },
                        {
                            type: "image",
                            src: "/hotels/Markazia.jpg",
                            alt: "Madinah Hotel View",
                            span: "col-span-1 row-span-1",
                        },
                        {
                            type: "image",
                            src: "/hotels/manart Al misk.jpg",
                            alt: "Makkah Hotel View",
                            span: "col-span-1 row-span-1",
                        },
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className={`relative rounded-2xl overflow-hidden group ${item.span}`}
                        >
                            {item.type === "video" ? (
                                <video
                                    src={item.src}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                />
                            ) : (
                                <Image
                                    src={item.src}
                                    alt={item.alt}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110" // Assuming type is 'image' if not 'video'
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                            )}
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                <p className="text-white font-medium text-sm md:text-base drop-shadow-md">
                                    {item.alt}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
