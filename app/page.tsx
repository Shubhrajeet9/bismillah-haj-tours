"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plane, Users, HeartHandshake, CheckCircle } from "lucide-react";
import { FaMosque, FaKaaba } from "react-icons/fa"; // Using react-icons for specific Islamic icons
import HotelCard from "@/components/HotelCard";
import Testimonials from "@/components/Testimonials";
import FAQAccordion from "@/components/FAQAccordion";
import SpecialOfferBanner from "@/components/SpecialOfferBanner";
import GallerySection from "@/components/GallerySection";

export default function Home() {
  const openBookingModal = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("open-booking-modal"));
    }
  };

  return (
    <div className="flex flex-col gap-0">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-transparent overflow-hidden pt-24 pb-12 lg:pt-10 lg:pb-0">
        {/* Mobile Background Image - Visible only on small screens */}
        <div className="absolute inset-0 z-0 lg:hidden">
          <Image
            src="/kaaba-hero.png"
            alt="Kaaba Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30"></div>
        </div>

        {/* Background Decorative Elements - Desktop */}
        <div className="absolute top-0 right-0 w-full lg:w-1/3 h-full bg-gradient-to-b lg:bg-gradient-to-l from-emerald-50/50 to-transparent -z-10 pointer-events-none hidden lg:block"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 lg:w-96 lg:h-96 bg-secondary-50/30 rounded-full blur-3xl -z-10 transform translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid lg:grid-cols-2 gap-12 lg:gap-12 items-center relative">
          <div className="text-center lg:text-left space-y-6 lg:space-y-8 animate-fade-in-up order-2 lg:order-1 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white lg:bg-emerald-100/50 lg:border-emerald-200 lg:text-emerald-800 text-xs lg:text-sm font-medium shadow-sm mx-auto lg:mx-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Bookings Open for Ramadan 2026
            </div>

            <div className="space-y-3 lg:space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold font-heading text-white lg:text-gray-900 leading-[1.1] tracking-tight">
                Umrah & Hajj, <br />
                <span className="text-emerald-400 lg:text-emerald-600">made peaceful.</span>
              </h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-200 lg:text-gray-500 font-heading" dir="rtl">
                عمرہ اور حج — آسان، پُرسکون اور بااعتماد
              </h2>
            </div>

            <div className="space-y-2">
              <p className="text-lg lg:text-xl text-gray-100 lg:text-gray-600 max-w-lg leading-relaxed font-medium lg:font-normal mx-auto lg:mx-0">
                Trusted khidmat, guided ziyarat, and complete support — so you can focus entirely on your ibadah.
              </p>
              <p className="text-base lg:text-lg text-gray-200 lg:text-gray-500 font-light mx-auto lg:mx-0" dir="rtl">
                مکمل خدمت، رہنمائی اور سپورٹ — تاکہ آپ عبادت پر مکمل توجہ دے سکیں
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
              <button
                onClick={openBookingModal}
                className="bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 hover:shadow-emerald-300 transform hover:scale-105 active:scale-95 duration-300 flex items-center justify-center gap-2"
              >
                Start Your Journey <ArrowRight size={18} />
              </button>
              <a
                href="https://wa.me/919922998701"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/90 backdrop-blur-sm text-gray-800 px-8 py-4 rounded-full font-semibold border border-gray-200 hover:bg-white transition-all transform hover:scale-105 hover:shadow-lg active:scale-95 duration-300 flex items-center justify-center gap-2"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="flex flex-wrap gap-4 sm:gap-6 pt-8 border-t border-white/20 lg:border-gray-100 justify-center lg:justify-start">
              <div className="flex items-center gap-2 text-sm font-medium text-white lg:text-gray-600">
                <Plane className="text-emerald-400 lg:text-emerald-500" size={18} /> Direct Flights
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-white lg:text-gray-600">
                <FaMosque className="text-emerald-400 lg:text-emerald-500" size={18} /> Ziyarat Included
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-white lg:text-gray-600">
                <HeartHandshake className="text-emerald-400 lg:text-emerald-500" size={18} /> 24/7 Support
              </div>
            </div>
          </div>

          <div className="relative h-[600px] w-full hidden lg:block lg:order-2">
            {/* Decorative background shape */}
            <div className="absolute -top-4 -right-4 bottom-4 left-4 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-[3rem] transform rotate-2"></div>

            {/* Main image container */}
            <div className="absolute inset-0 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-emerald-100">
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/30 via-transparent to-transparent z-10"></div>

              <Image
                src="/kaaba-hero.png"
                alt="Kaaba Makkah"
                fill
                className="object-cover object-top"
                priority
              />

              {/* Floating Card - repositioned */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl z-20 border border-emerald-50">
                <div className="flex items-center gap-4">
                  <div className="bg-emerald-500 p-3 rounded-xl text-white shadow-lg shadow-emerald-500/30">
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Next Departure: 16th Feb 2026</p>
                    <p className="text-sm text-emerald-600 font-medium">Ramadan Special Group</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-heading text-emerald-900">Why Khidmat Matters</h2>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">We don't just sell tours; we provide khidmat. Our focus is your comfort and peace of mind.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Users size={32} />, title: "Experienced Guides", desc: "Expert Molanas to guide you through every step of Umrah & Ziyarat." },
              { icon: <FaMosque size={32} />, title: "Close to Haram", desc: "Hotels selected for waking distance comfort, especially for elderly pilgrims." },
              { icon: <Plane size={32} />, title: "Hassle-free Travel", desc: "Visa, tickets, laundry, and transport - we handle everything." },
            ].map((feature, i) => (
              <div key={i} className="group p-8 rounded-3xl bg-white border border-gray-100 hover:border-emerald-100 hover:shadow-xl hover:shadow-emerald-900/5 transition-all duration-300">
                <div className="w-16 h-16 mx-auto bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-800 transition-colors">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIAL OFFER BANNER */}
      <SpecialOfferBanner />

      {/* HIGHLIGHTS SECTION */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold font-heading text-gray-900">Our Premium Stays</h2>
              <p className="text-gray-600 mt-2">Comfortable hotels near Haram for your peace of mind.</p>
            </div>
            <Link href="/services" className="text-emerald-600 font-medium hover:text-emerald-700 flex items-center gap-2">
              View All Services <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <HotelCard
              name="Manar Al Misk"
              location="Makkah"
              distance="~750m from Haram"
              rating={4}
              imageSrc="/hotels/manart Al misk.jpg"
              features={["Premium Rooms", "Shuttle Available", "Wifi"]}
            />
            <HotelCard
              name="Markaziya Hotel"
              location="Madinah"
              distance="~150m from Masjid-e-Nabawi"
              rating={5}
              imageSrc="/hotels/Markazia.jpg"
              features={["Close to Gate 25", "Full Board", "Luxury"]}
            />
            <HotelCard
              name="Jada Ajjayd"
              location="Makkah"
              distance="~400m from Haram"
              rating={4}
              imageSrc="/hotels/jada.png"
              features={["Walking Distance", "Buffet", "City View"]}
            />
          </div>
        </div>
      </section>

      {/* JOURNEY STEPS */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-600 font-semibold tracking-wider text-sm uppercase">Process</span>
            <h2 className="text-3xl font-bold font-heading text-gray-900 mt-2">Your Journey to Makkah</h2>
          </div>

          <div className="relative">
            {/* Line connection logic usually via absolute positioning or SVG. Simplified Stack for now */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 hidden md:block z-0"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {[
                { step: "01", title: "Book Consultation", desc: "Call us or visit our Pune office." },
                { step: "02", title: "Documentation", desc: "We handle Visa, insurance & flights." },
                { step: "03", title: "Training", desc: "Pre-departure guidance session." },
                { step: "04", title: "Departure", desc: "Fly with group & experienced leader." }
              ].map((step, i) => (
                <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm text-center">
                  <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4 border-4 border-white shadow-lg">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <GallerySection />
      <Testimonials />
      <FAQAccordion />

      {/* FINAL CTA */}
      <section className="py-24 bg-emerald-900 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">Ready for the Sacred Journey?</h2>
          <p className="text-xl text-emerald-100 mb-10">Ramadan 2026 bookings are filling up fast. Secure your spot today.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/ramadan-umrah-2026" className="bg-white text-emerald-900 px-8 py-4 rounded-full font-bold hover:bg-emerald-50 transition-colors">
              View Ramadan Package
            </Link>
            <a href="https://wa.me/919922998701" className="bg-transparent border-2 border-emerald-400 text-white px-8 py-4 rounded-full font-bold hover:bg-emerald-800 transition-colors">
              WhatsApp Inquiry
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
