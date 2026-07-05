import React from "react";
import { Stethoscope, Microscope, Sparkles, CheckCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";

const specializations = [
  {
    icon: Stethoscope,
    title: "Clinical Dermatology",
    body: "Expert diagnosis and evidence-based treatment of all skin conditions — from chronic diseases like eczema, psoriasis, and vitiligo to infections, allergies, and pigmentation disorders.",
  },
  {
    icon: Microscope,
    title: "Trichology (Hair Care)",
    body: "Specialized care for hair and scalp health including hair loss (alopecia), scalp infections, anti-dandruff treatments, and advanced laser hair therapy.",
  },
  {
    icon: Sparkles,
    title: "Aesthetic Medicine",
    body: "Advanced aesthetic procedures including laser hair removal, skin glow therapies, acne scar revision, and hyper-pigmentation treatments for radiant, confident skin.",
  },
];

const credentials = [
  "MBBS – Bachelor of Medicine & Surgery",
  "DDVL – Diploma in Dermatology, Venereology & Leprosy",
  "10+ Years of Clinical Practice",
  "Specialist in Dermatology & Trichology",
];

export default function AboutSection() {
  const { openBooking } = useApp();

  return (
    <section id="about" data-testid="about-section" className="relative py-20 md:py-28 bg-[#F5F0E8]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">

        {/* Section label */}
        <div className="flex items-center gap-3 mb-12">
          <div className="h-px w-10 bg-[#B8965A]" />
          <span className="text-[10px] tracking-[0.32em] uppercase text-[#B8965A] font-sans">
            Meet Your Doctor
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">

          {/* ── Doctor Info ── */}
          <div className="lg:col-span-4">
            {/* Doctor card */}
            <div className="bg-[#FDFBF7] rounded-3xl p-7 border border-[#E2D9CC] shadow-sm mb-6">
              <div className="h-20 w-20 rounded-2xl bg-[#EDE6D8] flex items-center justify-center mb-5">
                <svg width="32" height="32" viewBox="0 0 30 30" fill="none">
                  <path d="M15 2 L16.8 13.2 L28 15 L16.8 16.8 L15 28 L13.2 16.8 L2 15 L13.2 13.2 Z" stroke="#B8965A" strokeWidth="1.2" fill="none" strokeLinejoin="round"/>
                </svg>
              </div>
              <h2 className="font-serif text-2xl leading-tight text-[#2C2C2C]">
                Dr. A. Ganga<br />Harish Gupta
              </h2>
              <p className="text-sm text-[#B8965A] font-medium tracking-wide mt-1">MBBS, DDVL</p>
              <div className="mt-5 space-y-2">
                {credentials.map((c) => (
                  <div key={c} className="flex items-start gap-2">
                    <CheckCircle className="h-3.5 w-3.5 text-[#B8965A] mt-0.5 shrink-0" strokeWidth={2} />
                    <span className="text-xs text-[#555555] leading-relaxed">{c}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Fee + hours card */}
            <div className="bg-[#2C2C2C] text-[#FDFBF7] rounded-3xl p-6">
              <p className="text-[10px] tracking-[0.28em] uppercase text-[#C9B99A] mb-4">Consultation Details</p>
              <div className="flex items-end gap-2 mb-1">
                <span className="font-serif text-4xl text-[#FDFBF7]">₹500</span>
                <span className="text-sm text-[#C9B99A] mb-1">per visit</span>
              </div>
              <p className="text-xs text-[#999999] mt-3 leading-relaxed">
                Mon – Sat: 10:30 AM – 8:30 PM<br />
                Morning: 11 AM – 2 PM<br />
                Evening: 7 PM – 8:30 PM<br />
                Sunday: Closed
              </p>
              <button
                onClick={() => openBooking()}
                className="mt-5 w-full bg-[#B8965A] hover:bg-[#C9A96B] text-white rounded-full py-2.5 text-sm font-medium transition-colors"
              >
                Book Appointment
              </button>
            </div>
          </div>

          {/* ── Specializations ── */}
          <div className="lg:col-span-8">
            <h3 className="font-serif text-4xl md:text-5xl text-[#2C2C2C] leading-tight mb-4">
              Specialised expertise<br />
              <span className="italic text-[#B8965A]">for every skin & hair concern.</span>
            </h3>
            <p className="text-base text-[#555555] leading-relaxed max-w-xl mb-10">
              At Sitarra Dermatology, every patient receives a personalized, clinically rigorous treatment plan — with the warmth and patience that complex skin conditions deserve.
            </p>
            <div className="grid grid-cols-1 gap-4">
              {specializations.map((s, i) => (
                <div
                  key={s.title}
                  data-testid={`about-pillar-${i}`}
                  className="group flex items-start gap-6 bg-[#FDFBF7] border border-[#E2D9CC] rounded-2xl p-6 hover:border-[#B8965A]/50 hover:shadow-md transition-all duration-300"
                >
                  <div className="shrink-0 h-12 w-12 rounded-xl bg-[#EDE6D8] group-hover:bg-[#B8965A] flex items-center justify-center transition-colors duration-300">
                    <s.icon className="h-5 w-5 text-[#B8965A] group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl text-[#2C2C2C] mb-2">{s.title}</h4>
                    <p className="text-sm text-[#555555] leading-relaxed">{s.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
