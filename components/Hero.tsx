"use client";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=1600&q=80",
    label: "Lounge & Bar",
  },
  {
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80",
    label: "Restaurant",
  },
  {
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1600&q=80",
    label: "Shortlet Rooms",
  },
];

const badges = [
  { icon: "🍸", label: "Premium Lounge" },
  { icon: "🍽️", label: "Restaurant" },
  { icon: "🛏️", label: "Shortlet Rooms" },
  { icon: "🎉", label: "Events & Parties" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Background slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transition: "opacity 1.5s ease",
            opacity: i === current ? 1 : 0,
            zIndex: 0,
          }}
        />
      ))}

      {/* Dark overlay with gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(10,15,30,0.6) 0%, rgba(10,15,30,0.85) 60%, rgba(10,15,30,0.98) 100%)",
          zIndex: 1,
        }}
      />

      {/* Purple gradient glow */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 70%)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          padding: "100px 24px 60px",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(124,58,237,0.2)",
            border: "1px solid rgba(124,58,237,0.4)",
            padding: "6px 16px",
            borderRadius: "100px",
            marginBottom: "24px",
            fontSize: "12px",
            letterSpacing: "0.15em",
            color: "#c4b5fd",
            fontWeight: 600,
            textTransform: "uppercase",
          }}
        >
          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#a855f7", display: "inline-block" }} />
          Iju Road, Ifako-Ijaiye, Lagos
        </div>

        {/* Main Title */}
        <h1
          className="font-display"
          style={{
            fontSize: "clamp(52px, 12vw, 110px)",
            lineHeight: 0.9,
            marginBottom: "16px",
            color: "#ffffff",
          }}
        >
          <span className="gradient-text-gold">COZY</span>{" "}
          <span style={{ color: "#ffffff" }}>VIBES</span>
          <br />
          <span className="gradient-text">VAULT</span>
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: "clamp(13px, 2vw, 16px)",
            color: "#94a3b8",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            marginBottom: "16px",
            fontWeight: 500,
          }}
        >
          Lounge • Restaurant • Shortlet & Lodging
        </p>

        {/* Tagline */}
        <p
          className="font-serif"
          style={{
            fontSize: "clamp(20px, 4vw, 32px)",
            color: "#fbbf24",
            marginBottom: "40px",
            fontStyle: "italic",
          }}
        >
          Eat • Drink • Vibe • Stay
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "48px",
          }}
        >
          <a
            href="#contact"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
              color: "#fff",
              padding: "14px 28px",
              borderRadius: "10px",
              textDecoration: "none",
              fontSize: "15px",
              fontWeight: 700,
              letterSpacing: "0.03em",
              transition: "all 0.3s ease",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(124,58,237,0.5)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            🍸 Book a Table
          </a>
          <a
            href="#rooms"
            style={{
              background: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
              color: "#fff",
              padding: "14px 28px",
              borderRadius: "10px",
              textDecoration: "none",
              fontSize: "15px",
              fontWeight: 700,
              letterSpacing: "0.03em",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(59,130,246,0.5)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            🛏️ Reserve a Room
          </a>
          <a
            href="#events"
            style={{
              background: "linear-gradient(135deg, #d97706, #fbbf24)",
              color: "#0f172a",
              padding: "14px 28px",
              borderRadius: "10px",
              textDecoration: "none",
              fontSize: "15px",
              fontWeight: 700,
              letterSpacing: "0.03em",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(251,191,36,0.5)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            🎉 Plan an Event
          </a>
        </div>

        {/* Badge strip */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {badges.map((b) => (
            <div
              key={b.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                padding: "8px 14px",
                borderRadius: "8px",
                fontSize: "13px",
                color: "#e2e8f0",
                fontWeight: 500,
              }}
            >
              <span>{b.icon}</span>
              {b.label}
            </div>
          ))}
        </div>

        {/* Slide indicators */}
        <div style={{ display: "flex", gap: "8px", justifyContent: "center", marginTop: "32px" }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: i === current ? "28px" : "8px",
                height: "8px",
                borderRadius: "100px",
                background: i === current ? "#fbbf24" : "rgba(255,255,255,0.3)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s ease",
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>

      {/* Scroll down */}
      <a
        href="#about"
        style={{
          position: "absolute",
          bottom: "30px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
          color: "rgba(255,255,255,0.4)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "4px",
          textDecoration: "none",
          fontSize: "11px",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        <span>Scroll</span>
        <ChevronDown size={16} style={{ animation: "bounce 2s infinite" }} />
      </a>

      <style>{`
        @keyframes bounce {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </section>
  );
}
