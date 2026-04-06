"use client";

const experiences = [
  {
    id: "lounge",
    icon: "🍸",
    title: "LOUNGE & BAR",
    subtitle: "Sip, Relax & Vibe",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80",
    color: "#7c3aed",
    gradient: "linear-gradient(135deg, #7c3aed, #6d28d9)",
    features: [
      "Premium cocktails & signature drinks",
      "VIP sections & bottle service",
      "Live DJ & great music",
      "Happy hour specials",
      "Perfect for date nights & hangouts",
    ],
    cta: "Experience the Vibe",
    href: "#lounge",
  },
  {
    id: "restaurant",
    icon: "🍽️",
    title: "RESTAURANT",
    subtitle: "Nigerian & Continental Cuisine",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    color: "#f59e0b",
    gradient: "linear-gradient(135deg, #d97706, #fbbf24)",
    features: [
      "Jollof rice, grills & seafood",
      "Breakfast, lunch & dinner",
      "Small chops for events",
      "Private dining available",
      "Corporate lunch packages",
    ],
    cta: "View Menu",
    href: "#restaurant",
  },
  {
    id: "rooms",
    icon: "🛏️",
    title: "SHORTLET & LODGING",
    subtitle: "Your Home Away From Home",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    color: "#3b82f6",
    gradient: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
    features: [
      "Clean, comfortable rooms",
      "Daily, weekly & monthly rates",
      "AC, WiFi, DSTV included",
      "Perfect for couples & travelers",
      "Corporate accommodation",
    ],
    cta: "Book a Room",
    href: "#rooms",
  },
];

export default function Experiences() {
  return (
    <section
      id="experiences"
      style={{
        padding: "100px 24px",
        background: "rgba(255,255,255,0.01)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div
            style={{
              display: "inline-block",
              background: "rgba(251,191,36,0.1)",
              border: "1px solid rgba(251,191,36,0.3)",
              padding: "4px 14px",
              borderRadius: "100px",
              fontSize: "11px",
              letterSpacing: "0.15em",
              color: "#fbbf24",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: "16px",
            }}
          >
            Our Services
          </div>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(36px, 6vw, 56px)", color: "#fff", marginBottom: "12px" }}
          >
            EVERYTHING YOU NEED{" "}
            <span className="gradient-text">IN ONE PLACE</span>
          </h2>
          <p style={{ color: "#64748b", fontSize: "15px", maxWidth: "500px", margin: "0 auto" }}>
            Three premium experiences seamlessly combined for your ultimate Lagos lifestyle.
          </p>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}
        >
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="card-hover"
              style={{
                borderRadius: "20px",
                overflow: "hidden",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                cursor: "pointer",
              }}
            >
              {/* Image */}
              <div style={{ position: "relative", height: "220px", overflow: "hidden" }}>
                <img
                  src={exp.image}
                  alt={exp.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.5s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(10,15,30,0.9) 0%, transparent 60%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: "16px",
                    left: "16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span style={{ fontSize: "24px" }}>{exp.icon}</span>
                  <div>
                    <div
                      className="font-display"
                      style={{ fontSize: "22px", color: "#fff", lineHeight: 1 }}
                    >
                      {exp.title}
                    </div>
                    <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "2px" }}>
                      {exp.subtitle}
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: "24px" }}>
                <ul style={{ listStyle: "none", marginBottom: "24px" }}>
                  {exp.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        color: "#94a3b8",
                        fontSize: "14px",
                        padding: "6px 0",
                        borderBottom: "1px solid rgba(255,255,255,0.04)",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <span style={{ color: exp.color, fontSize: "10px" }}>●</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={exp.href}
                  style={{
                    display: "block",
                    textAlign: "center",
                    background: exp.gradient,
                    color: exp.id === "restaurant" ? "#0f172a" : "#fff",
                    padding: "12px",
                    borderRadius: "10px",
                    textDecoration: "none",
                    fontSize: "14px",
                    fontWeight: 700,
                    letterSpacing: "0.03em",
                    transition: "opacity 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  {exp.cta} →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
