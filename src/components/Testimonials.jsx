import React, { useCallback, useEffect, useState } from "react";
import { Star, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { googleReviews } from "@/data/mockData";

function StarRow({ count = 5 }) {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(count)].map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-[#F5C842] text-[#F5C842]" />
      ))}
    </div>
  );
}

function GoogleLogo({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M21.805 10.023H12v4.273h5.618c-.252 1.43-1.014 2.642-2.16 3.455v2.874h3.496c2.048-1.887 3.228-4.666 3.228-7.957 0-.642-.057-1.264-.166-1.867-.07-.245-.14-.48-.21-.778z"
        fill="#4285F4"
      />
      <path
        d="M12 22c2.77 0 5.092-.918 6.788-2.49l-3.496-2.873c-.918.615-2.094.98-3.292.98-2.532 0-4.674-1.71-5.44-4.005H2.955v2.96C4.64 20.044 8.077 22 12 22z"
        fill="#34A853"
      />
      <path
        d="M6.56 13.613A5.921 5.921 0 0 1 6.22 12c0-.56.098-1.104.34-1.613V7.427H2.955A9.99 9.99 0 0 0 2 12c0 1.615.387 3.14 1.072 4.49l3.488-2.877z"
        fill="#FBBC05"
      />
      <path
        d="M12 6.38c1.385 0 2.63.477 3.61 1.414l2.702-2.702C16.574 3.642 14.466 2.75 12 2.75 8.077 2.75 4.64 4.708 2.955 7.61l3.606 2.96C7.326 8.09 9.468 6.38 12 6.38z"
        fill="#EA4335"
      />
    </svg>
  );
}

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });

  const [active, setActive] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActive(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
    return () => emblaApi.off("select", onSelect);
  }, [emblaApi, onSelect]);

  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const handleBooking = (e) => {
    e.preventDefault();
    document.querySelector("[data-testid='nav-book-now-btn']")?.click();
  };

  return (
    <section
      id="reviews"
      data-testid="testimonials-section"
      className="relative py-20 md:py-28 bg-[#FDFBF7]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        {/* ── Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-[#B8965A]" />
              <span className="text-[10px] tracking-[0.32em] uppercase text-[#B8965A] font-sans">
                Patient Stories
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-[#2C2C2C]">
              What our patients
              <br />
              <span className="italic text-[#B8965A]">say about us.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            <div className="inline-flex items-center gap-3 bg-white border border-[#E2D9CC] rounded-2xl px-5 py-4 shadow-sm">
              <GoogleLogo size={28} />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-serif text-2xl text-[#2C2C2C] leading-none">
                    4.8
                  </span>
                  <StarRow />
                </div>
                <p className="text-[11px] text-[#777777] mt-1">
                  Based on Google Maps Reviews
                </p>
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=Siri+Laxmi+Arcade+Chikkadpally+Hyderabad"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#B8965A] hover:text-[#2C2C2C] transition-colors"
            >
              View on Google Maps <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* ── Embla Carousel ── */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-5">
            {googleReviews.map((r, i) => (
              <div
                key={r.id}
                data-testid={`review-card-${r.id}`}
                className={`flex-none w-[320px] md:w-[380px] bg-white border rounded-3xl p-7 flex flex-col gap-4 shadow-sm transition-all duration-300 ${
                  i === active
                    ? "border-[#B8965A]/50 shadow-md"
                    : "border-[#E2D9CC]"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="h-10 w-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                      style={{ background: r.avatarColor }}
                    >
                      {r.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#2C2C2C]">
                        {r.name}
                      </p>
                      <p className="text-[11px] text-[#777777]">{r.date}</p>
                    </div>
                  </div>
                  <GoogleLogo size={18} />
                </div>
                <StarRow count={r.rating} />
                <p className="text-sm text-[#444444] leading-relaxed flex-1">
                  "{r.text}"
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Navigation ── */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {googleReviews.map((_, i) => (
              <button
                key={i}
                onClick={() => emblaApi?.scrollTo(i)}
                aria-label={`Review ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active ? "w-8 bg-[#2C2C2C]" : "w-2 bg-[#C9B99A]"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              data-testid="testimonial-prev"
              className="h-11 w-11 rounded-full border border-[#E2D9CC] hover:bg-[#2C2C2C] hover:text-[#FDFBF7] hover:border-[#2C2C2C] flex items-center justify-center transition-all duration-300"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              onClick={next}
              data-testid="testimonial-next"
              className="h-11 w-11 rounded-full border border-[#E2D9CC] hover:bg-[#2C2C2C] hover:text-[#FDFBF7] hover:border-[#2C2C2C] flex items-center justify-center transition-all duration-300"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* ── Bottom CTA ── */}
        <div className="mt-14 bg-[#F5F0E8] rounded-3xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#E2D9CC]">
          <div>
            <p className="font-serif text-2xl text-[#2C2C2C]">
              Ready to experience the star treatment?
            </p>
            <p className="text-sm text-[#555555] mt-1">
              Book your consultation at ₹500 · Mon – Sat, Chikkadpally
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="tel:+918466881581"
              className="inline-flex items-center gap-2 border border-[#2C2C2C] text-[#2C2C2C] hover:bg-[#2C2C2C] hover:text-[#FDFBF7] rounded-full px-6 py-2.5 text-sm transition-all duration-300"
            >
              Call Now
            </a>
            <a
              href="#booking"
              onClick={handleBooking}
              className="inline-flex items-center gap-2 bg-[#2C2C2C] text-[#FDFBF7] hover:bg-[#B8965A] rounded-full px-6 py-2.5 text-sm transition-all duration-300"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
