"use client";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";
import { GOOGLE_SCRIPT_URL } from "@/lib/constants";
import FadeIn from "@/components/FadeIn";

export default function ContactPage() {
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitting(true);
        const form = e.currentTarget;
        const formData = new FormData(form);
        const data = new URLSearchParams();

        formData.forEach((value, key) => data.append(key, value.toString()));
        data.append("source", "Contact Page Form");

        try {
            if (GOOGLE_SCRIPT_URL) {
                await fetch(GOOGLE_SCRIPT_URL, {
                    method: "POST",
                    body: data,
                });
            } else {
                await new Promise(resolve => setTimeout(resolve, 1000));
            }
            setSubmitted(true);
            form.reset();
        } catch (error) {
            console.error("Contact form error", error);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn className="text-center mb-16">
                    <h1 className="text-4xl font-bold font-heading text-emerald-900 mb-4">Contact Us</h1>
                    <p className="text-gray-600">Visit our office or get in touch regarding any queries.</p>
                </FadeIn>

                <div className="grid lg:grid-cols-3 gap-10">
                    {/* Contact Info */}
                    <FadeIn direction="right" className="lg:col-span-1 space-y-6">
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
                                    <p className="text-gray-900 font-medium">+91 9579 411 765</p>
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
                            <a href="https://wa.me/919579411765" className="block w-full bg-white text-emerald-900 text-center font-bold py-3 rounded-lg hover:bg-emerald-50 transition-colors">
                                Chat Now
                            </a>
                        </div>
                    </FadeIn>

                    {/* Contact Form */}
                    <FadeIn direction="left" className="lg:col-span-2 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="text-2xl font-bold font-heading text-gray-900 mb-8">Send us an Enquiry</h3>
                        {submitted ? (
                            <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-2xl text-center">
                                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">✓</div>
                                <h4 className="text-xl font-bold text-emerald-900 mb-2">Message Sent Successfully!</h4>
                                <p className="text-gray-600">We will get back to you shortly.</p>
                                <button onClick={() => setSubmitted(false)} className="mt-6 text-emerald-600 font-medium hover:underline">Send another message</button>
                            </div>
                        ) : (
                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Full Name</label>
                                        <input type="text" name="name" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="Enter your name" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                                        <input type="tel" name="phone" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="+91" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700">Subject</label>
                                    <select name="subject" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition-all">
                                        <option>General Enquiry</option>
                                        <option>Ramadan Umrah 2026</option>
                                        <option>Umrah Khidmat Offer</option>
                                        <option>Other</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700">Message</label>
                                    <textarea name="message" rows={5} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="How can we help you?"></textarea>
                                </div>

                                <button type="submit" disabled={submitting} className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200 disabled:opacity-50">
                                    {submitting ? "Sending..." : "Send Message"}
                                </button>
                            </form>
                        )}
                    </FadeIn>
                </div>

                {/* Map Section */}
                <FadeIn delay={0.3} className="mt-16 max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-sm border border-gray-100 h-[400px] relative bg-gray-100">
                    <iframe
                        width="100%"
                        height="100%"
                        id="gmap_canvas"
                        src="https://maps.google.com/maps?q=Cafe%20Zam%20Zam%2C%20Kausar%20Baugh%2C%20Kondhwa%2C%20Pune&t=&z=15&ie=UTF8&iwloc=&output=embed"
                        frameBorder="0"
                        scrolling="no"
                        marginHeight={0}
                        marginWidth={0}
                        className="w-full h-full"
                    ></iframe>
                </FadeIn>
            </div>
        </div>
    );
}
