"use client";
import AnimatedSection from "@/components/AnimatedSection";

const stats = [
  { value: "3 in 1", label: "Lounge + Restaurant + Rooms", icon: "✨" },
  { value: "Iju Rd", label: "Prime Lagos Location", icon: "📍" },
  { value: "All Events", label: "Celebrations Welcome", icon: "🎊" },
  { value: "Cozy", label: "Perfect Atmosphere", icon: "🌟" },
];

export default function About() {
  return (
    <section id="about" style={{ padding: "100px 24px", maxWidth: "1280px", margin: "0 auto" }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "64px",
        alignItems: "center",
        marginBottom: "80px",
      }}>
        {/* Text */}
        <AnimatedSection>
          <div style={{
            display: "inline-block",
            background: "rgba(124,58,237,0.15)",
            border: "1px solid rgba(124,58,237,0.3)",
            padding: "4px 14px",
            borderRadius: "100px",
            fontSize: "11px",
            letterSpacing: "0.15em",
            color: "#a855f7",
            textTransform: "uppercase",
            fontWeight: 600,
            marginBottom: "16px",
          }}>
            About Us
          </div>
          <h2 className="font-display" style={{ fontSize: "clamp(36px,6vw,56px)", lineHeight: 1, marginBottom: "8px", color: "#fff" }}>
            WELCOME TO
          </h2>
          <h2 className="font-display gradient-text" style={{ fontSize: "clamp(36px,6vw,56px)", lineHeight: 1, marginBottom: "24px" }}>
            COZY VIBES VAULT
          </h2>
          <p style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: "15px", marginBottom: "16px" }}>
            Lagos&apos; premier lifestyle destination combining three incredible experiences under one roof.
            Whether you&apos;re here to wine and dine, party with friends, or need a cozy place to stay —
            we&apos;ve crafted the perfect space for you.
          </p>
          <p style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: "15px", marginBottom: "16px" }}>
            Nestled on bustling Iju Road beside Heritage Center in Ifako-Ijaiye, we serve young professionals,
            couples, corporate clients, event celebrants, travelers, and entertainment lovers with unmatched
            quality and vibrant atmosphere.
          </p>
          <p style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: "15px", marginBottom: "32px" }}>
            Our premium lounge pours signature cocktails, our restaurant delights with Nigerian and continental
            cuisine, and our comfortable shortlet rooms offer a cozy home away from home — all in one amazing location.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a href="#contact" style={{
              background: "linear-gradient(135deg,#7c3aed,#3b82f6)",
              color: "#fff", padding: "12px 24px", borderRadius: "8px",
              textDecoration: "none", fontSize: "14px", fontWeight: 700,
              transition: "opacity 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              Book Now
            </a>
            <a href="https://wa.me/2348036245880?text=Hi%20Cozy%20Vibes!%20I%27d%20like%20to%20know%20more."
              target="_blank" rel="noopener noreferrer"
              style={{
                background: "#25d366", color: "#fff", padding: "12px 24px",
                borderRadius: "8px", textDecoration: "none", fontSize: "14px", fontWeight: 700,
              }}>
              WhatsApp Us
            </a>
          </div>
        </AnimatedSection>

        {/* Image grid */}
        <AnimatedSection delay={150}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div style={{ borderRadius: "16px", overflow: "hidden", height: "220px", gridColumn: "1 / -1" }}>
              <img
                src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80"
                alt="Cozy Vibes Vault Lounge"
                style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s", display: "block" }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              />
            </div>
            <div style={{ borderRadius: "12px", overflow: "hidden", height: "150px" }}>
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80"
                alt="Restaurant Food"
                style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s", display: "block" }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              />
            </div>
            <div style={{ borderRadius: "12px", overflow: "hidden", height: "150px" }}>
              <img
                src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80"
                alt="Cozy Room"
                style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s", display: "block" }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              />
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Stats */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "16px",
      }}>
        {stats.map((s, i) => (
          <AnimatedSection key={s.value} delay={i * 80}>
            <div className="card-hover" style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "16px",
              padding: "28px 24px",
              textAlign: "center",
              cursor: "default",
              height: "100%",
            }}>
              <div style={{ fontSize: "28px", marginBottom: "8px" }}>{s.icon}</div>
              <div className="font-display gradient-text-gold" style={{ fontSize: "28px", marginBottom: "6px" }}>{s.value}</div>
              <div style={{ color: "#64748b", fontSize: "13px" }}>{s.label}</div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
