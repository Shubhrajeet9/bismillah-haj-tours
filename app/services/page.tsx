import { HandHeart, FileText, Plane, Map, BookOpen, Coffee, Bus, Phone, ShieldCheck } from "lucide-react";

const services = [
    { icon: <HandHeart size={32} />, title: "Umrah Assistance", desc: "Step-by-step guidance from booking to return." },
    { icon: <ShieldCheck size={32} />, title: "Hajj Guidance", desc: "Special classes & on-ground support for Hajj rituals." },
    { icon: <FileText size={32} />, title: "Visa & Docs", desc: "Hassle-free visa processing and documentation handling." },
    { icon: <Plane size={32} />, title: "Return Flights", desc: "Best connections via Saudi Airlines, Indigo & more." },
    { icon: <Map size={32} />, title: "Ziyarat Program", desc: "Guided tours to historical Islamic sites in Makkah & Madinah." },
    { icon: <BookOpen size={32} />, title: "Religious Guide", desc: "Qualified Aalim covering all spiritual aspects/maslas." },
    { icon: <Coffee size={32} />, title: "Meals & Comfort", desc: "Hygienic Indian buffet meals served 3 times daily." },
    { icon: <Bus size={32} />, title: "Local Transport", desc: "AC buses for Jeddah, Makkah & Madinah transfers." },
    { icon: <Phone size={32} />, title: "24/7 Support", desc: "Dedicated team available on WhatsApp & Call throughout your trip." },
];

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold font-heading text-emerald-900 mb-4">Our Services</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">We take care of the logistics so you can take care of your soul. Experience a worry-free spiritual journey with our comprehensive services.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((s, i) => (
                        <div key={i} className="group p-8 rounded-3xl border border-gray-100 bg-white hover:border-emerald-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 relative overflow-hidden">
                            {/* Hover Gradient Background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 shadow-sm">
                                    {s.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-800 transition-colors">{s.title}</h3>
                                <p className="text-gray-500 leading-relaxed group-hover:text-gray-600">{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
