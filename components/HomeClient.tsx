"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plane, Users, HeartHandshake, CheckCircle, Utensils, ShoppingBag, Droplet, BookOpen, Ticket, MessageSquare, Download, FileCheck, Hotel, MapPin, Shirt, Bus, Briefcase, Repeat, Bell, User, Car, Gift, Percent } from "lucide-react";
import { FaMosque, FaKaaba } from "react-icons/fa"; // Using react-icons for specific Islamic icons
import HotelCard from "@/components/HotelCard";
import Testimonials from "@/components/Testimonials";
import FAQAccordion from "@/components/FAQAccordion";
import SpecialOfferBanner from "@/components/SpecialOfferBanner";
import GallerySection from "@/components/GallerySection";
import FadeIn from "@/components/FadeIn";
import MiniCountdown from "@/components/MiniCountdown";

export default function HomeClient() {
  const openBookingModal = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("open-booking-modal"));
    }
  };

  return (
    <div className="flex flex-col gap-0">
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center bg-transparent overflow-hidden pt-28 pb-12 lg:pt-10 lg:pb-0">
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
          <div className="text-center lg:text-left space-y-6 lg:space-y-8 order-2 lg:order-1 relative z-10">
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white lg:bg-emerald-100/50 lg:border-emerald-200 lg:text-emerald-800 text-xs lg:text-sm font-medium shadow-sm mx-auto lg:mx-0">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Bookings Open for Ramadan 2026
              </div>
            </FadeIn>

            <FadeIn delay={0.2} className="space-y-3 lg:space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold font-heading text-white lg:text-gray-900 leading-[1.1] tracking-tight">
                Umrah & Haj, <br />
                <span className="text-emerald-400 lg:text-emerald-600">made peaceful.</span>
              </h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-200 lg:text-gray-500 font-heading" dir="rtl">
                عمرہ اور حج — آسان، پُرسکون اور بااعتماد
              </h2>
            </FadeIn>

            <FadeIn delay={0.3} className="space-y-2">
              <p className="text-lg lg:text-xl text-gray-100 lg:text-gray-600 max-w-lg leading-relaxed font-medium lg:font-normal mx-auto lg:mx-0">
                Trusted khidmat, guided ziyarat, and complete support — so you can focus entirely on your ibadah.
              </p>
              <p className="text-base lg:text-lg text-gray-200 lg:text-gray-500 font-light mx-auto lg:mx-0" dir="rtl">
                مکمل خدمت، رہنمائی اور سپورٹ — تاکہ آپ عبادت پر مکمل توجہ دے سکیں
              </p>
            </FadeIn>

            <FadeIn delay={0.4} className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
              <button
                onClick={openBookingModal}
                className="bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 hover:shadow-emerald-300 transform hover:scale-105 active:scale-95 duration-300 flex items-center justify-center gap-2"
              >
                Start Your Journey <ArrowRight size={18} />
              </button>
              <a href="https://wa.me/919579411765"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/90 backdrop-blur-sm text-gray-800 px-8 py-4 rounded-full font-semibold border border-gray-200 hover:bg-white transition-all transform hover:scale-105 hover:shadow-lg active:scale-95 duration-300 flex items-center justify-center gap-2"
              >
                Chat on WhatsApp
              </a>
            </FadeIn>

            <FadeIn delay={0.5} className="flex flex-wrap gap-4 sm:gap-6 pt-8 border-t border-white/20 lg:border-gray-100 justify-center lg:justify-start">
              <div className="flex items-center gap-2 text-sm font-medium text-white lg:text-gray-600">
                <FaMosque className="text-emerald-400 lg:text-emerald-500" size={18} /> Ziyarat Included
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-white lg:text-gray-600">
                <HeartHandshake className="text-emerald-400 lg:text-emerald-500" size={18} /> 24/7 Support
              </div>
            </FadeIn>
          </div>

          <FadeIn direction="left" delay={0.3} className="relative h-[600px] w-full hidden lg:block lg:order-2">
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
          </FadeIn>
        </div>
      </section>

      {/* FEATURED PACKAGES */}
      <section className="py-24 bg-gray-50 from-gray-50 to-white relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn className="text-center mb-16">
            <span className="text-emerald-600 font-semibold tracking-wider text-sm uppercase">Choose Your Journey</span>
            <h2 className="text-3xl md:text-5xl font-bold font-heading text-emerald-950 mt-2">Our Spiritual Packages</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Designed for your comfort, focused on your Ibadah. Choose the package that suits you best.</p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {/* Package 1: Ramadan Umrah - FEATURED */}
            <FadeIn delay={0.1} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-emerald-500 hover:shadow-2xl transition-all duration-300 group flex flex-col relative h-full">
              <div className="absolute top-0 inset-x-0 bg-emerald-600 text-white text-center text-[10px] py-1 font-bold tracking-widest uppercase z-20">
                Limited Seats Available
              </div>

              <div className="relative h-56 xl:h-48 overflow-hidden mt-6">
                <Image
                  src="/kaaba-hero.png"
                  alt="Ramadan Umrah 2026"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white text-left">
                  <p className="text-[10px] font-medium text-emerald-300 mb-0.5">Full Month Experience</p>
                  <h3 className="text-lg font-bold">Ramadan Umrah 2026</h3>
                </div>
                <div className="absolute top-2 right-2 bg-red-500 text-white text-[9px] font-black px-2 py-0.5 rounded shadow-lg animate-pulse z-30">
                  🔥 POPULAR
                </div>
              </div>

              <div className="p-5 flex flex-col flex-grow relative bg-white">
                <MiniCountdown targetDate={new Date("2026-02-16T00:00:00")} />

                <div className="space-y-3 mb-6 flex-grow">
                  <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Departure</span>
                    <span className="font-bold text-emerald-950">16 Feb 2026</span>
                  </div>
                  <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Duration</span>
                    <span className="font-bold text-emerald-950">Full Month</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pb-1">
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Flight</span>
                    <span className="font-bold text-emerald-950">Included</span>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-1">Starting from</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-emerald-900 tracking-tight">₹1,70,000</span>
                    <span className="text-xs text-gray-400 font-bold">*</span>
                  </div>
                </div>

                <Link href="/ramadan-umrah-2026" className="w-full block text-center bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all mb-3 shadow-lg shadow-emerald-200/50 active:scale-[0.98]">
                  Book Now →
                </Link>
                <a href="/brochure/ramzan-umrah2026.jpeg" download className="w-full flex items-center justify-center gap-2 border border-emerald-100 text-emerald-600 py-2 rounded-xl font-bold hover:bg-emerald-50 transition-all text-xs">
                  <Download size={14} /> Brochure
                </a>
              </div>
            </FadeIn>

            {/* Package 1.5: Ramadan Umrah - 20 DAYS */}
            <FadeIn delay={0.15} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-emerald-100 hover:shadow-2xl transition-all duration-300 group flex flex-col relative h-full">
              <div className="absolute top-0 inset-x-0 bg-emerald-600 text-white text-center text-[10px] py-1 font-bold tracking-widest uppercase z-20">
                Premium 20 Days Offer
              </div>

              <div className="relative h-56 xl:h-48 overflow-hidden mt-6">
                <Image
                  src="/kaaba-hero.png"
                  alt="Ramadan Umrah 2026"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white text-left">
                  <p className="text-[10px] font-medium text-emerald-300 mb-0.5">Short Stay Option</p>
                  <h3 className="text-lg font-bold">Ramadan Umrah 2026 (20D)</h3>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-grow relative bg-white">
                <MiniCountdown targetDate={new Date("2026-02-16T00:00:00")} />

                <div className="space-y-3 mb-6 flex-grow">
                  <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Departure</span>
                    <span className="font-bold text-emerald-950">16 Feb 2026</span>
                  </div>
                  <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Duration</span>
                    <span className="font-bold text-emerald-950">20 Days Stay</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pb-1">
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Hotel</span>
                    <span className="font-bold text-emerald-950">Premium</span>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-1">Starting from</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-emerald-900 tracking-tight">₹1,50,000</span>
                    <span className="text-xs text-gray-400 font-bold">*</span>
                  </div>
                </div>

                <Link href="/ramadan-umrah-2026" className="w-full block text-center bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all mb-3 shadow-lg shadow-emerald-200/50 active:scale-[0.98]">
                  Book Now →
                </Link>
                <a href="/brochure/ramzan-umrah2026.jpeg" download className="w-full flex items-center justify-center gap-2 border border-emerald-100 text-emerald-600 py-2 rounded-xl font-bold hover:bg-emerald-50 transition-all text-xs">
                  <Download size={14} /> Brochure
                </a>
              </div>
            </FadeIn>

            {/* Package 2: Umrah Khidmat (Special) */}
            <FadeIn delay={0.2} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-emerald-100 hover:shadow-2xl transition-all duration-300 group flex flex-col h-full relative">
              <div className="absolute top-0 inset-x-0 bg-emerald-600 text-white text-center text-[10px] py-1 font-bold tracking-widest uppercase z-20">
                Best Value Offer
              </div>
              <div className="relative h-56 xl:h-48 overflow-hidden mt-6">
                <Image
                  src="/hotels/Markazia.jpg"
                  alt="Umrah Khidmat Offer"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white text-left">
                  <p className="text-[10px] font-medium text-emerald-300 mb-0.5">Group Special</p>
                  <h3 className="text-lg font-bold">Umrah Khidmat Offer</h3>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-grow bg-white">
                {/* Symmetry Spacer */}
                <div className="h-[52px] w-full bg-emerald-50/50 rounded-xl mb-4 border border-emerald-100/30 flex items-center justify-center">
                  <span className="text-emerald-700 text-[9px] font-black uppercase tracking-tighter opacity-60">Verified Experience</span>
                </div>

                <div className="space-y-3 mb-6 flex-grow">
                  <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Airline</span>
                    <span className="font-bold text-emerald-950">Saudi Airlines</span>
                  </div>
                  <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Dates</span>
                    <span className="font-bold text-emerald-950">Nov 2025</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pb-1">
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Includes</span>
                    <span className="font-bold text-emerald-950">Full Services</span>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-red-50 text-red-600 text-[9px] font-black px-1.5 py-0.5 rounded uppercase font-bold">Save ₹20k</span>
                    <span className="text-[10px] text-gray-400 line-through font-bold">₹1,15,000</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-emerald-600 tracking-tight">₹95,000</span>
                    <span className="text-xs text-gray-400 font-bold">*</span>
                  </div>
                </div>

                <Link href="/umrah-khidmat-offer" className="w-full block text-center bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all mb-3 shadow-lg shadow-emerald-200/50 active:scale-[0.98]">
                  View Offer →
                </Link>
                <a href="/brochure/special-unrah offer.jpeg" download className="w-full flex items-center justify-center gap-2 border border-emerald-100 text-emerald-700 py-2 rounded-xl font-bold hover:bg-emerald-50 transition-all text-xs">
                  <Download size={14} /> Brochure
                </a>
              </div>
            </FadeIn>

            {/* Package 3: 15 Days Regular */}
            <FadeIn delay={0.3} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-emerald-100 hover:shadow-2xl transition-all duration-300 group flex flex-col h-full relative">
              <div className="absolute top-0 inset-x-0 bg-emerald-600 text-white text-center text-[10px] py-1 font-bold tracking-widest uppercase z-20">
                Regular Choice
              </div>
              <div className="relative h-56 xl:h-48 overflow-hidden mt-6">
                <Image
                  src="/hotels/hayah-plaza.jpg"
                  alt="Regular Umrah"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white text-left">
                  <p className="text-[10px] font-medium text-emerald-300 mb-0.5">Budget Friendly</p>
                  <h3 className="text-lg font-bold">Umrah 15 Days Regular</h3>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-grow bg-white">
                {/* Symmetry Spacer */}
                <div className="h-[52px] w-full bg-gray-50/50 rounded-xl mb-4 border border-gray-100/30 flex items-center justify-center">
                  <span className="text-gray-400 text-[9px] font-black uppercase tracking-tighter opacity-60">Verified Experience</span>
                </div>

                <div className="space-y-3 mb-6 flex-grow">
                  <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Duration</span>
                    <span className="font-bold text-emerald-950">15 Days Stay</span>
                  </div>
                  <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Flight</span>
                    <span className="font-bold text-emerald-950">Akasa Air</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pb-1">
                    <span className="text-gray-400 font-bold uppercase text-[10px]">Dates</span>
                    <span className="font-bold text-emerald-950">Flexible 2025</span>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-1">Starting from</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-emerald-950 tracking-tight">₹84,999</span>
                    <span className="text-xs text-gray-400 font-bold">*</span>
                  </div>
                </div>

                <Link href="/umrah-regular" className="w-full block text-center bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all mb-3 shadow-lg shadow-emerald-200/50 active:scale-[0.98]">
                  Enquire Now →
                </Link>
                <a href="/brochure/regular.jpeg" download className="w-full flex items-center justify-center gap-2 border border-emerald-100 text-emerald-600 py-2 rounded-xl font-bold hover:bg-emerald-50 transition-all text-xs">
                  <Download size={14} /> Brochure
                </a>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.4} className="mt-12 p-8 md:p-12 bg-emerald-950 rounded-[2rem] text-center text-white relative overflow-hidden group">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/hajj-banner.png"
                alt="Hajj Pilgrimage"
                fill
                className="object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-950/80 to-transparent" />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 max-w-6xl mx-auto">
              <div className="text-left md:max-w-xl">
                <span className="inline-block bg-white/10 backdrop-blur-md text-emerald-300 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-4">
                  Registration Open
                </span>
                <h3 className="text-3xl md:text-4xl font-bold mb-4 font-heading leading-tight text-white">
                  Planning for <span className="text-emerald-400">Haj 2026?</span>
                </h3>
                <p className="text-emerald-100/80 text-lg leading-relaxed mb-6">
                  Join our exclusive waiting list for the upcoming Haj season. Limited slots available for premium service packages.
                </p>
                <div className="flex items-center gap-4 text-sm text-emerald-200/60 font-medium">
                  <span className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Limited Availability
                  </span>
                  <span className="w-1 h-1 rounded-full bg-white/20" />
                  <span>Verified Operator</span>
                </div>
              </div>

              <div className="shrink-0 space-y-3 w-full md:w-auto">
                <Link
                  href="/hajj-package-2026"
                  className="w-full md:w-auto bg-white text-emerald-950 px-10 py-4 rounded-2xl font-black hover:bg-emerald-50 transition-all shadow-xl shadow-white/10 active:scale-[0.98] text-lg text-center"
                >
                  View Haj Details
                </Link>
                <p className="text-[10px] text-emerald-300/50 text-center md:text-right">
                  *Advance registration highly recommended
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SERVICES INCLUDED - INCLUSION & EXCLUSION */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-12 text-center">
            <span className="text-emerald-600 font-semibold tracking-wider text-xs uppercase">Full Package Details</span>
            <h2 className="text-2xl font-bold font-heading text-emerald-950 mt-1">Services & Inclusions</h2>
          </FadeIn>

          <FadeIn className="mb-16">
            {/* INCLUSIONS */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 uppercase font-heading text-left">Inclusion</h2>
              <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-6 text-left">
                {[
                  { icon: <FileCheck strokeWidth={1.5} />, label: "Haj Visa" },
                  { icon: <Plane strokeWidth={1.5} />, label: "Ticket" },
                  { icon: <Hotel strokeWidth={1.5} />, label: "Stay" },
                  { icon: <Utensils strokeWidth={1.5} />, label: "Meals" },
                  { icon: <Shirt strokeWidth={1.5} />, label: "Laundry" },
                  { icon: <Bus strokeWidth={1.5} />, label: "Transport" },
                  { icon: <Droplet strokeWidth={1.5} />, label: "Zam Zam" },
                  { icon: <MapPin strokeWidth={1.5} />, label: "Ziyarat" },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-start gap-3 group">
                    <div className="w-16 h-16 rounded-full border-2 border-gray-800 flex items-center justify-center text-gray-800 group-hover:bg-gray-800 group-hover:text-white transition-all duration-300">
                      <div className="scale-125">{item.icon}</div>
                    </div>
                    <span className="text-sm font-bold text-emerald-900 leading-tight">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* EXCLUSIONS */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8 uppercase font-heading text-left">Exclusion</h2>
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 text-left">
                {[
                  { icon: <Briefcase strokeWidth={1.5} />, label: "Excess Baggage" },
                  { icon: <Repeat strokeWidth={1.5} />, label: "Tawaf-e-Ziyarat" },
                  { icon: <Bell strokeWidth={1.5} />, label: "Room Service" },
                  { icon: <User strokeWidth={1.5} />, label: "Porter Services" },
                  { icon: <Car strokeWidth={1.5} />, label: "Individual Transfer" },
                  { icon: <Gift strokeWidth={1.5} />, label: "Qurbani" },
                  { icon: <Percent strokeWidth={1.5} />, label: "GST & TCS" },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-start gap-3 group">
                    <div className="w-16 h-16 rounded-full border-2 border-gray-800 flex items-center justify-center text-gray-800 group-hover:bg-gray-800 group-hover:text-white transition-all duration-300">
                      <div className="scale-125">{item.icon}</div>
                    </div>
                    <span className="text-sm font-bold text-emerald-900 leading-tight">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <SpecialOfferBanner />

      {/* HIGHLIGHTS SECTION */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold font-heading text-gray-900">Our Premium Stays</h2>
              <p className="text-gray-600 mt-2">Comfortable hotels near Haram for your peace of mind.</p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FadeIn delay={0.1}>
              <HotelCard
                name="Manar Al Misk"
                location="Makkah"
                distance="~750m from Haram"
                rating={4}
                imageSrc="/hotels/manart Al misk.jpg"
                features={["Premium Rooms", "Shuttle Available", "Wifi"]}
              />
            </FadeIn>
            <FadeIn delay={0.2}>
              <HotelCard
                name="Markaziya Hotel"
                location="Madinah"
                distance="~150m from Masjid-e-Nabawi"
                rating={5}
                imageSrc="/hotels/Markazia.jpg"
                features={["Close to Gate 25", "Full Board", "Luxury"]}
              />
            </FadeIn>
            <FadeIn delay={0.3}>
              <HotelCard
                name="Jada Ajjayd"
                location="Makkah"
                distance="~400m from Haram"
                rating={4}
                imageSrc="/hotels/jada.png"
                features={["Walking Distance", "Buffet", "City View"]}
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* JOURNEY STEPS - PATH TO PEACE */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn className="text-center mb-16 space-y-4">
            <span className="inline-block py-1 px-3 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold tracking-widest uppercase border border-emerald-100">
              The Process
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-gray-900">
              The Path to <span className="text-emerald-700">Peace</span>
            </h2>
            <p className="max-w-2xl mx-auto text-gray-500 text-lg">
              We've simplified the journey into four seamless steps, handling every detail so your heart remains focused on worship.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              {
                step: "01",
                title: "Consultation",
                desc: "Begin with a personal conversation. We understand your needs, budget, and spiritual goals.",
                icon: <MessageSquare size={24} />
              },
              {
                step: "02",
                title: "Seamless Booking",
                desc: "We handle the complexities—visa processing, flight arrangements, and premium hotel reservations.",
                icon: <CheckCircle size={24} />
              },
              {
                step: "03",
                title: "Pre-Flight Guidance",
                desc: "Attend our comprehensive seminar. Learn the rituals, travel tips, and spiritual preparations.",
                icon: <BookOpen size={24} />
              },
              {
                step: "04",
                title: "Blessed Departure",
                desc: "Travel with your group leader. From Pune airport to the Holy Land, you are never alone.",
                icon: <Plane size={24} />
              }
            ].map((item, i) => (
              <FadeIn key={i} delay={0.1 * i} className="h-full">
                <div className="group relative bg-white rounded-3xl p-8 hover:bg-emerald-700 transition-all duration-500 shadow-sm hover:shadow-2xl hover:-translate-y-2 border border-gray-100 hover:border-emerald-600 overflow-hidden h-full">
                  {/* Background Pattern on Hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-6">
                      <span className="text-5xl font-bold text-gray-100 group-hover:text-emerald-500/30 transition-colors font-heading">
                        {item.step}
                      </span>
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 group-hover:bg-white/10 group-hover:text-white flex items-center justify-center transition-colors">
                        {item.icon}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-white mb-3 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 group-hover:text-emerald-100 text-sm leading-relaxed transition-colors">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <FadeIn>
        <GallerySection />
      </FadeIn>
      <FadeIn>
        <Testimonials />
      </FadeIn>
      <FadeIn>
        <FAQAccordion />
      </FadeIn>

      {/* FINAL CTA */}
      <section className="py-24 bg-emerald-900 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
        <FadeIn className="relative z-10 max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">Ready for the Sacred Journey?</h2>
          <p className="text-xl text-emerald-100 mb-10">Ramadan 2026 bookings are filling up fast. Secure your spot today.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/ramadan-umrah-2026" className="bg-white text-emerald-900 px-8 py-4 rounded-full font-bold hover:bg-emerald-50 transition-colors">
              View Ramadan Package
            </Link>
            <a href="https://wa.me/919579411765" className="bg-transparent border-2 border-emerald-400 text-white px-8 py-4 rounded-full font-bold hover:bg-emerald-800 transition-colors">
              WhatsApp Inquiry
            </a>
          </div>
        </FadeIn>
      </section>
    </div >
  );
}
