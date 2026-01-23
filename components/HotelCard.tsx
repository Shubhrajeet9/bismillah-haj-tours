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
        <div className="bg-white rounded-[2rem] overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 group h-full flex flex-col hover:-translate-y-1">
            <div className="relative h-64 w-full bg-gray-100 overflow-hidden">
                {imageSrc ? (
                    <Image
                        src={imageSrc}
                        alt={name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">
                        <span className="text-sm font-medium">Image Coming Soon</span>
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>

                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-gray-900 uppercase tracking-widest shadow-sm border border-emerald-100/50">
                    {location}
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <div className="flex gap-0.5 text-amber-400 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-lg">
                        {[...Array(rating)].map((_, i) => (
                            <Star key={i} size={14} fill="currentColor" className="drop-shadow-sm" />
                        ))}
                    </div>
                </div>
            </div>

            <div className="p-7 flex flex-col flex-grow relative">
                <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900 font-heading leading-tight mb-2">{name}</h3>
                    <div className="flex items-center text-gray-500 text-sm font-medium">
                        <MapPin size={16} className="text-emerald-600 mr-2 shrink-0" />
                        <span>{distance}</span>
                    </div>
                </div>

                {features.length > 0 && (
                    <div className="mt-auto pt-5 border-t border-gray-100">
                        <div className="flex flex-wrap gap-2">
                            {features.map((feature, idx) => (
                                <span key={idx} className="bg-emerald-50 text-emerald-700 text-[10px] px-3 py-1.5 rounded-lg font-bold border border-emerald-100/50 uppercase tracking-wider">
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
