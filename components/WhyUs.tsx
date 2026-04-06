"use client";

const targets = [
  {
    icon: "💼",
    title: "Young Professionals",
    desc: "After-work relaxation, networking venue, quality food and drinks in a professional yet fun atmosphere.",
  },
  {
    icon: "💑",
    title: "Couples & Romance",
    desc: "Date night destination with romantic ambiance, private dining, and couples' shortlet rooms.",
  },
  {
    icon: "👥",
    title: "Social Groups",
    desc: "Friends' hangout spot for group celebrations, share platters, drinks, and vibrant social atmosphere.",
  },
  {
    icon: "🏢",
    title: "Corporate Clients",
    desc: "Business meetings over meals, corporate event hosting, team bonding, and accommodation for business travelers.",
  },
  {
    icon: "🎊",
    title: "Event Celebrants",
    desc: "Birthdays, anniversaries, product launches, and private events — celebrations of all kinds welcome.",
  },
  {
    icon: "🎶",
    title: "Entertainment Lovers",
    desc: "Great music and vibes, weekend entertainment, DJ nights, and social atmosphere where the fun happens.",
  },
];

const reasons = [
  {
    icon: "✨",
    title: "3-in-1 Convenience",
    desc: "Lounge, restaurant, AND shortlet accommodation in one location. Eat, drink, party, and sleep — all under one roof!",
    color: "#7c3aed",
  },
  {
    icon: "🎯",
    title: "Perfect for Your Lifestyle",
    desc: "Designed for young professionals, couples, corporate clients, and entertainment lovers. We understand what you need!",
    color: "#3b82f6",
  },
  {
    icon: "📍",
    title: "Prime Iju Road Location",
    desc: "Easy to find on Iju Road beside Heritage Center, Ifako-Ijaiye. Accessible from all parts of Lagos.",
    color: "#fbbf24",
  },
  {
    icon: "🎉",
    title: "Events & Entertainment",
    desc: "Host your birthday, corporate event, or private party with us. Great vibes, professional service, unforgettable memories!",
    color: "#14b8a6",
  },
  {
    icon: "🍽️",
    title: "Quality Food & Drinks",
    desc: "Delicious Nigerian and continental cuisine. Premium bar selections. Something for every taste and occasion!",
    color: "#f59e0b",
  },
  {
    icon: "🛏️",
    title: "Comfortable Accommodation",
    desc: "Clean, cozy shortlet rooms for travelers, couples, and corporate guests. Flexible rates — daily, weekly, monthly!",
    color: "#a855f7",
  },
];

export default function WhyUs() {
  return (
    <>
      {/* Target Market */}
      <section
        style={{
          padding: "100px 24px",
          background: "rgba(59,130,246,0.02)",
          borderTop: "1px solid rgba(255,255,255,0.04)",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <div
              style={{
                display: "inline-block",
                background: "rgba(59,130,246,0.1)",
                border: "1px solid rgba(59,130,246,0.3)",
                padding: "4px 14px",
                borderRadius: "100px",
                fontSize: "11px",
                letterSpacing: "0.15em",
                color: "#60a5fa",
                textTransform: "uppercase",
                fontWeight: 600,
                marginBottom: "16px",
              }}
            >
              Our Community
            </div>
            <h2
              className="font-display"
              style={{ fontSize: "clamp(36px, 6vw, 56px)", color: "#fff", marginBottom: "12px" }}
            >
              DESIGNED{" "}
              <span style={{ color: "#60a5fa" }}>FOR YOU</span>
            </h2>
            <p style={{ color: "#64748b", fontSize: "15px" }}>Who loves Cozy Vibes Vault?</p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "16px",
            }}
          >
            {targets.map((t) => (
              <div
                key={t.title}
                className="card-hover"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "16px",
                  padding: "28px 22px",
                  transition: "border-color 0.3s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(59,130,246,0.3)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)")}
              >
                <div style={{ fontSize: "32px", marginBottom: "14px" }}>{t.icon}</div>
                <h3 style={{ color: "#fff", fontSize: "16px", fontWeight: 700, marginBottom: "10px" }}>
                  {t.title}
                </h3>
                <p style={{ color: "#64748b", fontSize: "13px", lineHeight: 1.7 }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section
        style={{
          padding: "100px 24px",
          borderTop: "1px solid rgba(255,255,255,0.04)",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2
              className="font-display"
              style={{ fontSize: "clamp(36px, 6vw, 56px)", color: "#fff", marginBottom: "12px" }}
            >
              WHY{" "}
              <span className="gradient-text">COZY VIBES VAULT?</span>
            </h2>
            <p style={{ color: "#64748b", fontSize: "15px" }}>
              Six reasons to make us your go-to Lagos destination
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "16px",
            }}
          >
            {reasons.map((r) => (
              <div
                key={r.title}
                className="card-hover"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "16px",
                  padding: "28px 22px",
                  transition: "border-color 0.3s",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = r.color + "50"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "-30px",
                    right: "-30px",
                    width: "100px",
                    height: "100px",
                    borderRadius: "50%",
                    background: r.color + "10",
                    pointerEvents: "none",
                  }}
                />
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: r.color + "20",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "22px",
                    marginBottom: "16px",
                  }}
                >
                  {r.icon}
                </div>
                <h3 style={{ color: "#fff", fontSize: "16px", fontWeight: 700, marginBottom: "10px" }}>
                  {r.title}
                </h3>
                <p style={{ color: "#64748b", fontSize: "13px", lineHeight: 1.7 }}>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Review */}
      <section
        style={{
          padding: "80px 24px",
          borderTop: "1px solid rgba(255,255,255,0.04)",
          background: "rgba(124,58,237,0.02)",
        }}
      >
        <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <h2
            className="font-display"
            style={{ fontSize: "36px", color: "#fff", marginBottom: "8px" }}
          >
            WHAT OUR GUESTS SAY
          </h2>
          <div style={{ display: "flex", justifyContent: "center", gap: "4px", marginBottom: "32px" }}>
            {"★★★☆☆".split("").map((s, i) => (
              <span key={i} style={{ fontSize: "22px", color: i < 3 ? "#fbbf24" : "#334155" }}>★</span>
            ))}
            <span style={{ color: "#64748b", fontSize: "14px", marginLeft: "8px", alignSelf: "center" }}>3.0 / 5.0</span>
          </div>

          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "16px",
              padding: "32px",
              marginBottom: "20px",
            }}
          >
            <p
              className="font-serif"
              style={{ color: "#e2e8f0", fontSize: "18px", fontStyle: "italic", marginBottom: "16px" }}
            >
              &ldquo;Price per person: ₦20,000-₦30,000&rdquo;
            </p>
            <p style={{ color: "#64748b", fontSize: "13px" }}>— Mayowa Olajide · 2 months ago</p>

            <div
              style={{
                marginTop: "20px",
                padding: "16px",
                background: "rgba(124,58,237,0.08)",
                borderRadius: "10px",
                borderLeft: "3px solid #7c3aed",
              }}
            >
              <p style={{ color: "#94a3b8", fontSize: "13px", lineHeight: 1.7 }}>
                <strong style={{ color: "#a855f7" }}>Management Response:</strong>{" "}
                &ldquo;Good morning Mr. Olajide. Thank you so much for your review and your patronage. It means a lot.&rdquo;
              </p>
              <p style={{ color: "#64748b", fontSize: "11px", marginTop: "6px" }}>2 months ago</p>
            </div>
          </div>

          <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "20px" }}>
            We value every customer! Your feedback helps us improve. Join our growing family of satisfied guests!
          </p>
          <a
            href="https://wa.me/2348036245880?text=Hi%20Cozy%20Vibes!%20I%27d%20like%20to%20share%20my%20experience."
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              background: "linear-gradient(135deg, #7c3aed, #3b82f6)",
              color: "#fff",
              padding: "12px 28px",
              borderRadius: "10px",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 700,
            }}
          >
            Share Your Experience
          </a>
        </div>
      </section>
    </>
  );
}
