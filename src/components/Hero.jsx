import React from "react";
import { ArrowUpRight, Star, Phone } from "lucide-react";
import { hero } from "@/data/mockData";
import { useApp } from "@/context/AppContext";

export default function Hero() {
  const { openBooking } = useApp();

  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden bg-[#FDFBF7]"
    >
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-[600px] w-[600px] rounded-full bg-[#EDE6D8]/40 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-[400px] w-[400px] rounded-full bg-[#F5F0E8]/60 blur-[100px]" />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* ── Left Copy ── */}
          <div className="lg:col-span-6">
            {/* Eyebrow pill */}
            <div className="fade-up inline-flex items-center gap-2 bg-[#EDE6D8] rounded-full px-4 py-1.5 mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B8965A]" />
              <span className="text-[10px] tracking-[0.28em] uppercase text-[#777777] font-sans">
                Chikkadpally, Hyderabad · Est. 2015
              </span>
            </div>

            <h1
              data-testid="hero-headline"
              className="fade-up fade-up-delay-1 font-serif text-[46px] md:text-[60px] lg:text-[72px] leading-[1.05] tracking-tight text-[#2C2C2C]"
            >
              Experience the{" "}
              <span className="italic text-[#B8965A]">Star Treatment</span>{" "}
              <br className="hidden md:block" />
              for Your Skin & Hair.
            </h1>

            <p
              data-testid="hero-subtitle"
              className="fade-up fade-up-delay-2 mt-7 max-w-lg text-base md:text-[17px] text-[#555555] leading-relaxed"
            >
              Advanced clinical dermatology, specialized trichology, and aesthetic wellness
              under the expert care of{" "}
              <strong className="text-[#2C2C2C] font-medium">Dr. A. Ganga Harish Gupta, MBBS DDVL</strong>.
            </p>

            {/* CTAs */}
            <div className="fade-up fade-up-delay-3 mt-9 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button
                onClick={() => openBooking()}
                data-testid="hero-book-btn"
                className="group inline-flex items-center gap-3 bg-[#2C2C2C] text-[#FDFBF7] hover:bg-[#444444] rounded-full pl-7 pr-3 py-3.5 text-sm font-medium transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Book a Consultation — ₹500
                <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-[#FDFBF7] text-[#2C2C2C] group-hover:rotate-45 transition-transform duration-500">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </span>
              </button>

              <a
                href="tel:+918466881581"
                className="inline-flex items-center gap-2 text-sm text-[#2C2C2C] hover:text-[#B8965A] transition-colors"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} />
                +91 84668 81581
              </a>
            </div>

            {/* Trust strip */}
            <div className="fade-up fade-up-delay-4 mt-10 flex flex-wrap items-center gap-6">
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#F5C842] text-[#F5C842]" />
                  ))}
                </div>
                <span className="text-xs text-[#777777] mt-1">4.8 · Google Reviews</span>
              </div>
              <div className="h-10 w-px bg-[#E2D9CC]" />
              <div className="flex flex-col">
                <span className="text-sm font-medium text-[#2C2C2C]">Mon – Sat</span>
                <span className="text-xs text-[#777777] mt-0.5">10:30 AM – 8:30 PM</span>
              </div>
              <div className="h-10 w-px bg-[#E2D9CC]" />
              <div className="flex flex-col">
                <span className="text-sm font-medium text-[#2C2C2C]">₹500</span>
                <span className="text-xs text-[#777777] mt-0.5">Consultation Fee</span>
              </div>
            </div>
          </div>

          {/* ── Right Image ── */}
          <div className="lg:col-span-6 relative">
            <div className="fade-up fade-up-delay-2 relative aspect-[4/5] rounded-[40px] overflow-hidden bg-[#EDE6D8] shadow-2xl">
              <img
                src={hero.image}
                alt="Sitarra Dermatology Clinic"
                className="absolute inset-0 h-full w-full object-cover"
                loading="eager"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C2C2C]/30 via-transparent to-transparent" />

              {/* Doctor card overlay */}
              <div className="absolute left-5 bottom-5 right-5 md:left-7 md:bottom-7 md:right-auto md:max-w-[280px] backdrop-blur-xl bg-[#FDFBF7]/90 rounded-2xl p-5 shadow-xl border border-[#E2D9CC]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 rounded-full bg-[#EDE6D8] flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 30 30" fill="none">
                      <path d="M15 2 L16.8 13.2 L28 15 L16.8 16.8 L15 28 L13.2 16.8 L2 15 L13.2 13.2 Z" stroke="#B8965A" strokeWidth="1.4" fill="none" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#2C2C2C]">Dr. A. Ganga Harish Gupta</p>
                    <p className="text-[10px] text-[#777777]">MBBS, DDVL</p>
                  </div>
                </div>
                <p className="text-xs text-[#555555] leading-relaxed">
                  Dermatology · Trichology · Aesthetic Medicine
                </p>
              </div>

              {/* Corner badge */}
              <div className="hidden md:flex absolute -top-3 -right-3 bg-[#FDFBF7] border border-[#E2D9CC] rounded-2xl px-4 py-2.5 shadow-sm flex-col items-center">
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#777777]">Available</span>
                <span className="text-xs font-medium text-[#2C2C2C] mt-0.5">Mon – Sat</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
