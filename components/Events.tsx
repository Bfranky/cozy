"use client";

const eventTypes = [
  {
    icon: "🎂",
    title: "Birthday Parties",
    desc: "Intimate or lavish celebrations — we make every birthday unforgettable with decorations, food, drinks, and entertainment.",
    tags: ["Custom Packages", "Decoration", "Entertainment"],
  },
  {
    icon: "💼",
    title: "Corporate Events",
    desc: "Professional setup for team building, product launches, business meetings, and staff parties with full catering.",
    tags: ["Professional Setup", "AV Equipment", "Catering"],
  },
  {
    icon: "🥂",
    title: "Private Parties",
    desc: "Bachelor/bachelorette parties, anniversaries, reunions, and themed events in exclusive VIP sections.",
    tags: ["VIP Sections", "Themed Events", "Exclusive"],
  },
  {
    icon: "🎵",
    title: "Social Gatherings",
    desc: "Friends hangouts, music listening parties, meet & greets, and group celebrations with flexible arrangements.",
    tags: ["DJ Available", "Group Rates", "Flexible"],
  },
];

const packageIncludes = [
  { icon: "🎨", label: "Venue Decoration" },
  { icon: "🍽️", label: "Food & Drinks" },
  { icon: "🎵", label: "Sound System/DJ" },
  { icon: "🧑‍💼", label: "Event Coordinator" },
  { icon: "🪑", label: "Tables & Seating" },
  { icon: "🔒", label: "Security" },
  { icon: "⏰", label: "Flexible Timing" },
  { icon: "📸", label: "Photo Ready Setup" },
];

export default function Events() {
  return (
    <section
      id="events"
      style={{
        padding: "100px 24px",
        background: "rgba(251,191,36,0.015)",
        borderTop: "1px solid rgba(251,191,36,0.06)",
        borderBottom: "1px solid rgba(251,191,36,0.06)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          bottom: "-100px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "700px",
          height: "400px",
          background: "radial-gradient(ellipse, rgba(251,191,36,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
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
            🎉 Events & Parties
          </div>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(36px, 6vw, 56px)", color: "#fff", marginBottom: "12px" }}
          >
            HOST YOUR EVENT AT{" "}
            <span className="gradient-text-gold">COZY VIBES VAULT</span>
          </h2>
          <p style={{ color: "#64748b", fontSize: "15px", maxWidth: "500px", margin: "0 auto" }}>
            Where Celebrations Come Alive — Professional service, amazing vibes, unforgettable memories.
          </p>
        </div>

        {/* Event types grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
            marginBottom: "60px",
          }}
        >
          {eventTypes.map((event) => (
            <div
              key={event.title}
              className="card-hover"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "16px",
                padding: "28px 24px",
                transition: "border-color 0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(251,191,36,0.3)")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)")}
            >
              <div style={{ fontSize: "36px", marginBottom: "16px" }}>{event.icon}</div>
              <h3 style={{ color: "#fff", fontSize: "18px", fontWeight: 700, marginBottom: "10px" }}>
                {event.title}
              </h3>
              <p style={{ color: "#64748b", fontSize: "13px", lineHeight: 1.7, marginBottom: "16px" }}>
                {event.desc}
              </p>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {event.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      background: "rgba(251,191,36,0.1)",
                      border: "1px solid rgba(251,191,36,0.2)",
                      color: "#fbbf24",
                      padding: "3px 10px",
                      borderRadius: "100px",
                      fontSize: "11px",
                      fontWeight: 600,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Packages includes */}
        <div
          style={{
            background: "rgba(251,191,36,0.04)",
            border: "1px solid rgba(251,191,36,0.15)",
            borderRadius: "20px",
            padding: "40px",
            textAlign: "center",
          }}
        >
          <h3
            className="font-display"
            style={{ fontSize: "28px", color: "#fbbf24", marginBottom: "8px" }}
          >
            EVENT PACKAGES INCLUDE
          </h3>
          <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "32px" }}>
            Everything you need for a perfect celebration
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
              gap: "12px",
              marginBottom: "36px",
            }}
          >
            {packageIncludes.map((item) => (
              <div
                key={item.label}
                style={{
                  background: "rgba(10,15,30,0.5)",
                  border: "1px solid rgba(251,191,36,0.1)",
                  borderRadius: "10px",
                  padding: "16px 12px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "24px", marginBottom: "8px" }}>{item.icon}</div>
                <div style={{ color: "#94a3b8", fontSize: "12px", fontWeight: 500 }}>{item.label}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="https://wa.me/2348036245880?text=Hi!%20I%27m%20planning%20an%20event%20at%20Cozy%20Vibes%20Vault.%20Can%20you%20send%20package%20details?"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "linear-gradient(135deg, #d97706, #fbbf24)",
                color: "#0f172a",
                padding: "13px 28px",
                borderRadius: "10px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 700,
              }}
            >
              🎉 Request Event Quote
            </a>
            <a
              href="tel:+2348036245880"
              style={{
                border: "1px solid rgba(251,191,36,0.4)",
                color: "#fbbf24",
                padding: "13px 28px",
                borderRadius: "10px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 700,
              }}
            >
              📞 Call to Plan
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
