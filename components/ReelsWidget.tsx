"use client";

import { useState } from "react";
import { X, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Configuration for reels
const REELS_DATA = [
    {
        id: 1,
        title: "Umrah Highlights",
        // Using Local Video from public/videos
        src: "/videos/reel.mp4",
        poster: "/kaaba-hero.png"
    }
];

export default function ReelsWidget() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Floating Widget Thumbnail - Smaller on mobile, bottom-left corner */}
            {!isOpen && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="fixed bottom-4 sm:bottom-24 left-3 sm:left-4 z-40 cursor-pointer"
                    onClick={() => setIsOpen(true)}
                    whileHover={{ scale: 1.05 }}
                >
                    {/* Smaller on mobile: w-16 h-24, larger on sm+: w-24 h-40 */}
                    <div className="relative w-16 h-24 sm:w-24 sm:h-40 rounded-lg sm:rounded-xl overflow-hidden shadow-2xl border-2 border-white/50 group">
                        {/* Live Video Preview - Muted & Autoplay */}
                        <video
                            src={REELS_DATA[0].src}
                            poster={REELS_DATA[0].poster}
                            className="w-full h-full object-cover"
                            autoPlay
                            muted
                            loop
                            playsInline
                        />

                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                        {/* Animated Border */}
                        <div className="absolute inset-0 border-2 border-emerald-500 rounded-lg sm:rounded-xl animate-pulse"></div>

                        {/* Play Icon Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center">
                                <Play size={10} className="text-white fill-white ml-0.5 sm:w-[14px] sm:h-[14px]" />
                            </div>
                        </div>

                        {/* Text Label */}
                        <div className="absolute bottom-1 sm:bottom-2 left-0 w-full text-center">
                            <span className="text-[8px] sm:text-[10px] text-white font-bold uppercase tracking-wider">Watch</span>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Full Screen Player Modal */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
                        onClick={() => setIsOpen(false)}
                    >
                        {/* Video Container */}
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="relative w-full max-w-sm aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setIsOpen(false)}
                                className="absolute top-4 right-4 z-20 w-8 h-8 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                            >
                                <X size={20} />
                            </button>

                            {/* Main Video Player - Autoplay with Sound enabled */}
                            <video
                                src={REELS_DATA[0].src}
                                className="w-full h-full object-cover"
                                autoPlay
                                controls
                                playsInline
                            />

                            {/* Overlay Info */}
                            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
                                <h3 className="text-white font-bold text-lg">{REELS_DATA[0].title}</h3>
                                <p className="text-emerald-300 text-sm">Bismillah Haj Tours</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
