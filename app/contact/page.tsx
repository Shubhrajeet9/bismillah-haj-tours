import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold font-heading text-emerald-900 mb-4">Contact Us</h1>
                    <p className="text-gray-600">Visit our office or get in touch regarding any queries.</p>
                </div>

                <div className="grid lg:grid-cols-3 gap-10">
                    {/* Contact Info */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Office Address</h3>
                            <div className="flex items-start gap-4 mb-6">
                                <MapPin className="text-emerald-500 shrink-0 mt-1" />
                                <p className="text-gray-600 leading-relaxed">
                                    Next to Zam Zam Cafe, <br />
                                    Kausarbagh, Kondhwa, <br />
                                    Pune – 411048
                                </p>
                            </div>
                            <div className="flex items-center gap-4 mb-6">
                                <Phone className="text-emerald-500 shrink-0" />
                                <div>
                                    <p className="text-gray-900 font-medium">+91 9922 998 701</p>
                                    <p className="text-gray-900 font-medium">+91 9890 024 227</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <Clock className="text-emerald-500 shrink-0" />
                                <p className="text-gray-600">
                                    Mon - Sat: 10:00 AM - 9:00 PM
                                </p>
                            </div>
                        </div>

                        <div className="bg-emerald-900 text-white p-8 rounded-2xl shadow-lg">
                            <h3 className="text-xl font-bold mb-4">Direct WhatsApp</h3>
                            <p className="text-emerald-100 mb-6">Get instant replies for package details.</p>
                            <a href="https://wa.me/919922998701" className="block w-full bg-white text-emerald-900 text-center font-bold py-3 rounded-lg hover:bg-emerald-50 transition-colors">
                                Chat Now
                            </a>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="text-2xl font-bold font-heading text-gray-900 mb-8">Send us an Enquiry</h3>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700">Full Name</label>
                                    <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="Enter your name" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                                    <input type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="+91" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">Subject</label>
                                <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition-all">
                                    <option>General Enquiry</option>
                                    <option>Ramadan Umrah 2026</option>
                                    <option>Umrah Khidmat Offer</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">Message</label>
                                <textarea rows={5} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="How can we help you?"></textarea>
                            </div>

                            <button type="submit" className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
