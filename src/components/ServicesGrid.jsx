import React from "react";
import { ArrowUpRight, CheckCircle } from "lucide-react";
import { services } from "@/data/mockData";
import { useApp } from "@/context/AppContext";

const tagColors = {
  Clarity:  { bg: "#EDE6D8", text: "#B8965A" },
  Renew:    { bg: "#E8EDE8", text: "#4A7C4A" },
  Radiance: { bg: "#E8E8EE", text: "#5A5AA0" },
  Care:     { bg: "#EDE8E8", text: "#A05A5A" },
};

export default function ServicesGrid() {
  const { openBooking } = useApp();

  return (
    <section id="services" data-testid="services-section" className="relative py-20 md:py-28 bg-[#FDFBF7]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-[#B8965A]" />
              <span className="text-[10px] tracking-[0.32em] uppercase text-[#B8965A] font-sans">Our Services</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-[#2C2C2C]">
              Expert care for every<br />
              <span className="italic text-[#B8965A]">skin concern.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#555555] leading-relaxed md:text-right">
            From clinical dermatology to advanced aesthetic treatments — all under one roof in Chikkadpally.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((s, i) => {
            const tag = tagColors[s.tag] || tagColors.Care;
            return (
              <button
                key={s.id}
                onClick={() => openBooking({ serviceId: s.id })}
                data-testid={`service-card-${s.id}`}
                className="group text-left relative overflow-hidden rounded-3xl bg-[#FDFBF7] border border-[#E2D9CC] hover:border-[#B8965A]/40 hover:shadow-xl transition-all duration-400 card-hover"
              >
                <div className="grid grid-cols-1 md:grid-cols-5">
                  {/* Image */}
                  <div className="md:col-span-2 relative overflow-hidden" style={{ minHeight: "200px" }}>
                    <img
                      src={s.image}
                      alt={s.name}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#FDFBF7]/20 md:to-[#FDFBF7]/60" />
                  </div>

                  {/* Content */}
                  <div className="md:col-span-3 p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.22em] uppercase font-medium rounded-full px-3 py-1"
                          style={{ background: tag.bg, color: tag.text }}
                        >
                          {s.tag}
                        </span>
                        <span className="text-[10px] text-[#B8965A] tracking-widest">0{i + 1}</span>
                      </div>

                      <h3 className="font-serif text-xl md:text-2xl text-[#2C2C2C] leading-snug mb-3">
                        {s.name}
                      </h3>
                      <p className="text-sm text-[#555555] leading-relaxed mb-5">{s.blurb}</p>

                      {/* Sub-items */}
                      <ul className="space-y-2">
                        {s.subItems.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-xs text-[#444444]">
                            <CheckCircle className="h-3.5 w-3.5 text-[#B8965A] shrink-0" strokeWidth={2} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      <span className="text-xs text-[#777777]">{s.duration}</span>
                      <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-[#EDE6D8] text-[#B8965A] group-hover:bg-[#2C2C2C] group-hover:text-[#FDFBF7] transition-all duration-300">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
