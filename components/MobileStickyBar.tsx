"use client";
import { useState, useEffect } from "react";
import { Phone } from "lucide-react";

export default function MobileStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Mobile sticky bottom bar */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 150,
          background: "rgba(10,15,30,0.97)",
          borderTop: "1px solid rgba(124,58,237,0.3)",
          backdropFilter: "blur(20px)",
          padding: "10px 16px",
          display: "flex",
          gap: "8px",
          transform: visible ? "translateY(0)" : "translateY(100%)",
          transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
        }}
        className="mobile-sticky-bar"
      >
        <a
          href="tel:+2348036245880"
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            background: "rgba(124,58,237,0.2)",
            border: "1px solid rgba(124,58,237,0.4)",
            color: "#a855f7",
            padding: "11px 8px",
            borderRadius: "10px",
            textDecoration: "none",
            fontSize: "13px",
            fontWeight: 700,
          }}
        >
          <Phone size={14} />
          Call Us
        </a>
        <a
          href="#contact"
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
            color: "#fff",
            padding: "11px 8px",
            borderRadius: "10px",
            textDecoration: "none",
            fontSize: "13px",
            fontWeight: 700,
          }}
        >
          🍸 Book Table
        </a>
        <a
          href="https://wa.me/2348036245880?text=Hi%20Cozy%20Vibes%20Vault!%20I%27d%20like%20to%20make%20a%20booking."
          target="_blank"
          rel="noopener noreferrer"
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#25d366",
            color: "#fff",
            padding: "11px 8px",
            borderRadius: "10px",
            textDecoration: "none",
            fontSize: "13px",
            fontWeight: 700,
          }}
        >
          💬 WhatsApp
        </a>
      </div>

      <style>{`
        .mobile-sticky-bar {
          display: none;
        }
        @media (max-width: 768px) {
          .mobile-sticky-bar {
            display: flex;
          }
          /* Add padding to body so content isn't hidden behind bar */
          body {
            padding-bottom: 72px;
          }
        }
      `}</style>
    </>
  );
}
