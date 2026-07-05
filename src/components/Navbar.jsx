import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, ChevronRight } from "lucide-react";
import { useApp } from "@/context/AppContext";

const links = [
  { label: "Home",            href: "#home" },
  { label: "Services",        href: "#services" },
  { label: "Patient Reviews", href: "#reviews" },
  { label: "Patient Portal",  href: "/dashboard", isRoute: true },
];

export default function Navbar() {
  const { user, openAuth, openBooking, logout } = useApp();
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAnchor = (href) => (e) => {
    e.preventDefault();
    setMobileOpen(false);
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-[#FDFBF7]/90 border-b border-[#E2D9CC] shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 flex items-center justify-between h-20">

        {/* ── Logo ── */}
        <Link to="/" data-testid="nav-logo" className="flex items-center gap-3 group">
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 transition-transform duration-500 group-hover:rotate-45">
            <path d="M15 2 L16.8 13.2 L28 15 L16.8 16.8 L15 28 L13.2 16.8 L2 15 L13.2 13.2 Z" stroke="#2C2C2C" strokeWidth="1.1" fill="none" strokeLinejoin="round"/>
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg tracking-[0.22em] text-[#2C2C2C] uppercase font-medium">Sitarra</span>
            <span className="text-[8px] tracking-[0.28em] uppercase text-[#777777] mt-0.5 font-sans">Dermatology</span>
          </div>
        </Link>

        {/* ── Desktop Nav ── */}
        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) =>
            l.isRoute ? (
              <Link
                key={l.href}
                to={l.href}
                data-testid={`nav-link-${l.label.toLowerCase().replace(/ /g, "-")}`}
                className="text-sm text-[#2C2C2C] hover:text-[#777777] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-[#2C2C2C] hover:after:w-full after:transition-all after:duration-300"
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.href}
                href={l.href}
                onClick={handleAnchor(l.href)}
                data-testid={`nav-link-${l.label.toLowerCase().replace(/ /g, "-")}`}
                className="text-sm text-[#2C2C2C] hover:text-[#777777] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-[#2C2C2C] hover:after:w-full after:transition-all after:duration-300"
              >
                {l.label}
              </a>
            )
          )}
        </nav>

        {/* ── Right Actions ── */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="hidden md:flex items-center gap-3">
              <Link
                to="/dashboard"
                data-testid="nav-dashboard-link"
                className="text-sm text-[#2C2C2C] hover:text-[#777777] transition-colors"
              >
                {user.name.split(" ")[0]}'s Portal
              </Link>
              <button
                onClick={logout}
                data-testid="nav-logout-btn"
                className="text-sm text-[#777777] hover:text-[#2C2C2C] transition-colors"
              >
                Sign out
              </button>
            </div>
          ) : (
            <button
              onClick={openAuth}
              data-testid="nav-login-btn"
              className="hidden md:inline text-sm text-[#2C2C2C] hover:text-[#777777] transition-colors"
            >
              Login
            </button>
          )}

          <button
            onClick={() => openBooking()}
            data-testid="nav-book-now-btn"
            className="group inline-flex items-center gap-2 bg-[#2C2C2C] text-[#FDFBF7] hover:bg-[#444444] rounded-full pl-5 pr-2 py-2 text-sm transition-all duration-300 shadow-sm hover:shadow-md"
          >
            Book Appointment
            <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-[#FDFBF7] text-[#2C2C2C] group-hover:translate-x-0.5 transition-transform">
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </button>

          {/* Mobile toggle */}
          <button
            className="md:hidden ml-1 p-2 rounded-full hover:bg-[#F5F0E8] transition"
            onClick={() => setMobileOpen((s) => !s)}
            data-testid="nav-mobile-toggle"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2D9CC] bg-[#FDFBF7]/97 backdrop-blur-xl" data-testid="nav-mobile-panel">
          <div className="px-6 py-6 flex flex-col gap-5">
            {links.map((l) =>
              l.isRoute ? (
                <Link key={l.href} to={l.href} onClick={() => setMobileOpen(false)} className="text-lg font-serif text-[#2C2C2C]">
                  {l.label}
                </Link>
              ) : (
                <a key={l.href} href={l.href} onClick={handleAnchor(l.href)} className="text-lg font-serif text-[#2C2C2C]">
                  {l.label}
                </a>
              )
            )}
            <div className="h-px bg-[#E2D9CC]" />
            {user ? (
              <>
                <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="text-sm text-[#2C2C2C]">Dashboard</Link>
                <button onClick={() => { logout(); setMobileOpen(false); }} className="text-sm text-left text-[#777777]">Sign out</button>
              </>
            ) : (
              <button onClick={() => { openAuth(); setMobileOpen(false); }} className="text-sm text-left text-[#2C2C2C]" data-testid="nav-mobile-login-btn">
                Login / Register
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
