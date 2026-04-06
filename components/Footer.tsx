"use client";
import { Phone, MapPin, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "#050a14",
        borderTop: "1px solid rgba(124,58,237,0.2)",
        padding: "70px 24px 30px",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "48px",
            marginBottom: "60px",
          }}
        >
          {/* Brand column */}
          <div>
            <div style={{ marginBottom: "16px" }}>
              <div
                className="font-display"
                style={{ fontSize: "26px", color: "#fbbf24", letterSpacing: "0.08em" }}
              >
                COZY VIBES VAULT
              </div>
              <div
                style={{
                  fontSize: "10px",
                  color: "#a855f7",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                Lounge • Restaurant • Shortlet
              </div>
            </div>
            <p
              className="font-serif"
              style={{
                color: "#64748b",
                fontSize: "14px",
                fontStyle: "italic",
                marginBottom: "20px",
                lineHeight: 1.6,
              }}
            >
              &ldquo;Eat. Drink. Vibe. Stay.&rdquo;
              <br />
              Your Lifestyle Destination
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              {[
                { icon: "IG", href: "#", label: "Instagram" },
                { icon: "FB", href: "#", label: "Facebook" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "10px",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#64748b",
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(124,58,237,0.2)"; e.currentTarget.style.color = "#a855f7"; e.currentTarget.style.borderColor = "rgba(124,58,237,0.4)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "#64748b"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4
              style={{
                color: "#fff",
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              Our Services
            </h4>
            <ul style={{ listStyle: "none" }}>
              {[
                "Lounge & Bar",
                "Restaurant & Dining",
                "Shortlet & Lodging",
                "Events & Parties",
                "Corporate Packages",
                "VIP Reservations",
              ].map((item) => (
                <li key={item} style={{ marginBottom: "10px" }}>
                  <a
                    href="#experiences"
                    style={{
                      color: "#64748b",
                      textDecoration: "none",
                      fontSize: "14px",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fbbf24")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{
                color: "#fff",
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              Quick Links
            </h4>
            <ul style={{ listStyle: "none" }}>
              {[
                { label: "Home", href: "#home" },
                { label: "Restaurant Menu", href: "#restaurant" },
                { label: "Rooms & Rates", href: "#rooms" },
                { label: "Photo Gallery", href: "#gallery" },
                { label: "Events", href: "#events" },
                { label: "Contact & Book", href: "#contact" },
              ].map((link) => (
                <li key={link.label} style={{ marginBottom: "10px" }}>
                  <a
                    href={link.href}
                    style={{
                      color: "#64748b",
                      textDecoration: "none",
                      fontSize: "14px",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#a855f7")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              style={{
                color: "#fff",
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              Contact Us
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <a
                href="https://maps.google.com/?q=94+Iju+Road+Ifako-Ijaiye+Lagos"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  gap: "10px",
                  color: "#64748b",
                  textDecoration: "none",
                  fontSize: "13px",
                  lineHeight: 1.5,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fbbf24")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
              >
                <MapPin size={16} style={{ flexShrink: 0, marginTop: "2px", color: "#a855f7" }} />
                94 Iju Road, beside Heritage Center,
                Ifako-Ijaiye, Lagos 101232
              </a>
              <a
                href="tel:+2348036245880"
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                  color: "#64748b",
                  textDecoration: "none",
                  fontSize: "13px",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fbbf24")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
              >
                <Phone size={16} style={{ color: "#fbbf24" }} />
                0803 624 5880
              </a>
              <a
                href="mailto:info@cozyvibesvault.com"
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                  color: "#64748b",
                  textDecoration: "none",
                  fontSize: "13px",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#60a5fa")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
              >
                <Mail size={16} style={{ color: "#60a5fa" }} />
                info@cozyvibesvault.com
              </a>
            </div>

            <div style={{ marginTop: "20px" }}>
              <a
                href="https://wa.me/2348036245880"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "#25d366",
                  color: "#fff",
                  padding: "10px 16px",
                  borderRadius: "8px",
                  textDecoration: "none",
                  fontSize: "13px",
                  fontWeight: 700,
                }}
              >
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "28px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <p style={{ color: "#334155", fontSize: "13px" }}>
              © {year} Cozy Vibes Vault. All rights reserved.
            </p>
            <div style={{ display: "flex", gap: "20px" }}>
              {["Privacy Policy", "Terms of Use"].map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{ color: "#334155", textDecoration: "none", fontSize: "12px" }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
