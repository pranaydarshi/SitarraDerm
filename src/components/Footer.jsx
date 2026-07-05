import React, { useState } from "react";
import { toast } from "sonner";
import { Instagram, Facebook, Youtube, MapPin, Clock, Phone, Mail, ExternalLink } from "lucide-react";
import { clinic } from "@/data/mockData";

export default function Footer() {
  const [email, setEmail] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("You're subscribed! We'll keep you updated.");
    setEmail("");
  };

  return (
    <footer id="contact" data-testid="site-footer" className="relative mt-0 bg-[#2C2C2C] text-[#EDE6D8]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">

          {/* ── Brand column ── */}
          <div className="md:col-span-4">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <svg width="28" height="28" viewBox="0 0 30 30" fill="none">
                <path d="M15 2 L16.8 13.2 L28 15 L16.8 16.8 L15 28 L13.2 16.8 L2 15 L13.2 13.2 Z" stroke="#C9B99A" strokeWidth="1.2" fill="none" strokeLinejoin="round"/>
              </svg>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-lg tracking-[0.22em] uppercase text-[#EDE6D8]">Sitarra</span>
                <span className="text-[8px] tracking-[0.28em] uppercase text-[#999999] mt-0.5">Dermatology</span>
              </div>
            </div>

            <p className="text-sm text-[#B8B8B8] leading-relaxed max-w-sm mb-8">
              Advanced clinical dermatology, specialized trichology, and aesthetic medicine — expert, compassionate care in Chikkadpally, Hyderabad.
            </p>

            {/* Newsletter */}
            <form onSubmit={submit} data-testid="footer-newsletter-form">
              <label className="block text-[10px] tracking-[0.28em] uppercase text-[#B8965A] mb-3">
                Health Tips & Clinic Updates
              </label>
              <div className="flex items-center gap-2 border-b border-[#444444] focus-within:border-[#C9B99A] transition-colors">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  data-testid="footer-newsletter-input"
                  className="flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-[#555555] text-[#EDE6D8]"
                />
                <button type="submit" data-testid="footer-newsletter-submit"
                  className="text-xs tracking-[0.22em] uppercase text-[#C9B99A] hover:text-[#EDE6D8] py-3 transition">
                  Subscribe →
                </button>
              </div>
            </form>
          </div>

          {/* ── Contact column ── */}
          <div className="md:col-span-4 md:col-start-6">
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#B8965A] mb-6">Find Us</p>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-[#B8965A] shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-[#EDE6D8] leading-relaxed">
                    1-1-191, Siri Laxmi Arcade, Shop No. 2,<br />
                    Near More Supermarket Lane,<br />
                    Opposite Pista House,<br />
                    Chikkadpally, Hyderabad,<br />
                    Telangana 500020.
                  </p>
                  <a
                    href={clinic.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-[#B8965A] hover:text-[#EDE6D8] transition mt-2"
                  >
                    Get Directions <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#B8965A] shrink-0" strokeWidth={1.5} />
                <a href="tel:+918466881581" className="text-[#EDE6D8] hover:text-[#C9B99A] transition">
                  +91 84668 81581
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#B8965A] shrink-0" strokeWidth={1.5} />
                <a href={`mailto:${clinic.email}`} className="text-[#EDE6D8] hover:text-[#C9B99A] transition">
                  {clinic.email}
                </a>
              </div>
            </div>
          </div>

          {/* ── Hours column ── */}
          <div className="md:col-span-3 md:col-start-10">
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#B8965A] mb-6">Clinic Hours</p>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 mt-0.5 text-[#B8965A] shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-[#EDE6D8] font-medium">Mon – Sat</p>
                  <p className="text-[#B8B8B8] mt-0.5">10:30 AM – 8:30 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 mt-0.5 text-[#444444] shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-[#777777]">Sunday</p>
                  <p className="text-[#555555] mt-0.5">Closed</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-[#3A3A3A] text-xs text-[#B8B8B8] leading-relaxed space-y-1">
                <p className="text-[#B8965A] uppercase tracking-[0.18em] text-[10px] mb-2">Session Timings</p>
                <p>☀ Morning: 11:00 AM – 2:00 PM</p>
                <p>🌙 Evening: 7:00 PM – 8:30 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="mt-16 pt-8 border-t border-[#3A3A3A] flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <p className="text-xs text-[#777777]">
            © {new Date().getFullYear()} Sitarra Dermatology, Hyderabad. All treatments performed by licensed practitioners.
          </p>
          <div className="flex items-center gap-3">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                data-testid={`footer-social-${i}`}
                className="h-9 w-9 rounded-full border border-[#3A3A3A] flex items-center justify-center hover:bg-[#B8965A] hover:border-[#B8965A] transition-all duration-300"
                aria-label="Social"
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
