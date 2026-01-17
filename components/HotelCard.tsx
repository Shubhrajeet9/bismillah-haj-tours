import Image from "next/image";
import { MapPin, Star } from "lucide-react";

interface HotelCardProps {
    name: string;
    distance: string;
    imageSrc?: string;
    rating?: number;
    location: "Makkah" | "Madinah";
    features?: string[];
}

export default function HotelCard({
    name,
    distance,
    imageSrc,
    rating = 5,
    location,
    features = [],
}: HotelCardProps) {
    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 group h-full flex flex-col">
            <div className="relative h-56 w-full bg-gray-200 overflow-hidden">
                {imageSrc ? (
                    <Image
                        src={imageSrc}
                        alt={name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-400 bg-gray-100">
                        <span className="text-sm">Image Coming Soon</span>
                    </div>
                )}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 uppercase tracking-wider shadow-sm">
                    {location}
                </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-900 font-heading">{name}</h3>
                    <div className="flex text-yellow-400">
                        {[...Array(rating)].map((_, i) => (
                            <Star key={i} size={14} fill="currentColor" />
                        ))}
                    </div>
                </div>

                <div className="flex items-center text-gray-600 mb-4 text-sm">
                    <MapPin size={16} className="text-emerald-500 mr-2 shrink-0" />
                    <span>{distance}</span>
                </div>

                {features.length > 0 && (
                    <div className="mt-auto pt-4 border-t border-gray-50">
                        <div className="flex flex-wrap gap-2">
                            {features.map((feature, idx) => (
                                <span key={idx} className="bg-gray-50 text-gray-600 text-[10px] px-2 py-1 rounded-md border border-gray-100 uppercase tracking-wide">
                                    {feature}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
