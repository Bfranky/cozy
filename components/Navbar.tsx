"use client";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Lounge", href: "#lounge" },
  { label: "Restaurant", href: "#restaurant" },
  { label: "Rooms", href: "#rooms" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(10,15,30,0.97)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(124,58,237,0.3)" : "none",
        backdropFilter: scrolled ? "blur(20px)" : "none",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px" }}>
          {/* Logo */}
          <a href="#home" style={{ textDecoration: "none" }}>
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <span className="font-display" style={{ fontSize: "22px", color: "#fbbf24", letterSpacing: "0.1em" }}>
                COZY VIBES VAULT
              </span>
              <span style={{ fontSize: "10px", color: "#a855f7", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                Lounge • Restaurant • Shortlet
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav style={{ display: "flex", gap: "28px", alignItems: "center" }} className="hidden-mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  color: "#cbd5e1",
                  textDecoration: "none",
                  fontSize: "13px",
                  fontWeight: 500,
                  letterSpacing: "0.05em",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fbbf24")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#cbd5e1")}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }} className="hidden-mobile">
            <a
              href="tel:+2348036245880"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                color: "#fbbf24",
                textDecoration: "none",
                fontSize: "13px",
                fontWeight: 600,
              }}
            >
              <Phone size={14} />
              0803 624 5880
            </a>
            <a
              href="#contact"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #3b82f6)",
                color: "#fff",
                padding: "10px 20px",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.03em",
              }}
            >
              Book Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            style={{
              background: "none",
              border: "none",
              color: "#fbbf24",
              cursor: "pointer",
              display: "none",
            }}
            className="show-mobile"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            background: "rgba(10,15,30,0.98)",
            borderTop: "1px solid rgba(124,58,237,0.3)",
            padding: "20px 24px",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{
                display: "block",
                color: "#cbd5e1",
                textDecoration: "none",
                padding: "12px 0",
                fontSize: "16px",
                fontWeight: 500,
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              {link.label}
            </a>
          ))}
          <div style={{ marginTop: "16px", display: "flex", gap: "12px" }}>
            <a
              href="tel:+2348036245880"
              style={{
                flex: 1,
                textAlign: "center",
                padding: "12px",
                border: "1px solid #fbbf24",
                color: "#fbbf24",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              Call Us
            </a>
            <a
              href="https://wa.me/2348036245880"
              style={{
                flex: 1,
                textAlign: "center",
                padding: "12px",
                background: "#25d366",
                color: "#fff",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </header>
  );
}
