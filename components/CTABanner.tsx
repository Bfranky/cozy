"use client";

export default function CTABanner() {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "100px 24px",
        textAlign: "center",
      }}
    >
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url(https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1600&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(124,58,237,0.88) 0%, rgba(10,15,30,0.92) 50%, rgba(59,130,246,0.85) 100%)",
          zIndex: 1,
        }}
      />

      {/* Animated orbs */}
      <div
        style={{
          position: "absolute",
          top: "-60px",
          left: "-60px",
          width: "250px",
          height: "250px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(251,191,36,0.25) 0%, transparent 70%)",
          zIndex: 1,
          animation: "float 6s ease-in-out infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-60px",
          right: "-60px",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)",
          zIndex: 1,
          animation: "float 8s ease-in-out infinite reverse",
        }}
      />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, maxWidth: "900px", margin: "0 auto" }}>
        <h2
          className="font-display"
          style={{
            fontSize: "clamp(48px, 10vw, 90px)",
            lineHeight: 0.95,
            marginBottom: "16px",
            color: "#fff",
          }}
        >
          EAT. DRINK.
          <br />
          <span className="gradient-text-gold">VIBE. STAY.</span>
        </h2>
        <p
          className="font-serif"
          style={{
            fontSize: "clamp(16px, 3vw, 22px)",
            color: "rgba(255,255,255,0.8)",
            marginBottom: "12px",
            fontStyle: "italic",
          }}
        >
          Experience Lagos&apos; Ultimate Lifestyle Destination
        </p>
        <p
          style={{
            color: "rgba(255,255,255,0.6)",
            fontSize: "14px",
            marginBottom: "48px",
            letterSpacing: "0.1em",
          }}
        >
          94 Iju Road, beside Heritage Center, Ifako-Ijaiye • Your Cozy Vibes Await!
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            gap: "14px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {[
            {
              label: "🍸 Book a Table",
              href: "#contact",
              bg: "rgba(124,58,237,0.9)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.2)",
            },
            {
              label: "🛏️ Reserve a Room",
              href: "#rooms",
              bg: "rgba(59,130,246,0.9)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.2)",
            },
            {
              label: "🎉 Plan Your Event",
              href: "#events",
              bg: "rgba(251,191,36,0.95)",
              color: "#0f172a",
              border: "1px solid transparent",
            },
            {
              label: "📞 Call: 0803 624 5880",
              href: "tel:+2348036245880",
              bg: "transparent",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.4)",
            },
          ].map((btn) => (
            <a
              key={btn.label}
              href={btn.href}
              style={{
                background: btn.bg,
                color: btn.color,
                border: btn.border,
                padding: "14px 26px",
                borderRadius: "10px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 700,
                transition: "all 0.3s ease",
                backdropFilter: "blur(10px)",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              {btn.label}
            </a>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
      `}</style>
    </section>
  );
}
