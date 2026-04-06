"use client";
import AnimatedSection from "@/components/AnimatedSection";

const offers = [
  {
    emoji: "⏰",
    badge: "Weekdays",
    badgeBg: "#7c3aed",
    title: "Happy Hour Special",
    desc: "Monday–Friday, 5PM–7PM. Enjoy discounted cocktails, beers, and selected drinks. Perfect for unwinding after work.",
    highlights: ["Selected cocktails & beers", "5 PM – 7 PM weekdays", "Perfect after-work vibes"],
    cta: "Enjoy Happy Hour",
    href: "https://wa.me/2348036245880?text=Hi!%20I%27d%20like%20to%20know%20more%20about%20the%20Happy%20Hour%20deals.",
    ctaBg: "linear-gradient(135deg, #7c3aed, #6d28d9)",
    ctaColor: "#fff",
    accent: "#a855f7",
    glow: "rgba(124,58,237,0.15)",
  },
  {
    emoji: "💑",
    badge: "Weekend Deal",
    badgeBg: "#d97706",
    title: "Weekend Getaway Package",
    desc: "2 nights in our VIP Couples Suite + complimentary breakfast + romantic dinner setup for two. The perfect Lagos escape.",
    highlights: ["2 nights accommodation", "Complimentary breakfast", "Dinner for two included"],
    price: "From ₦40,000",
    cta: "Book Package",
    href: "https://wa.me/2348036245880?text=Hi!%20I%27d%20like%20to%20book%20the%20Weekend%20Getaway%20Package.",
    ctaBg: "linear-gradient(135deg, #d97706, #fbbf24)",
    ctaColor: "#0f172a",
    accent: "#fbbf24",
    glow: "rgba(251,191,36,0.12)",
  },
  {
    emoji: "🎉",
    badge: "Limited Slots",
    badgeBg: "#0891b2",
    title: "Event Booking Promo",
    desc: "Book your event this month and get 10% off the total package price plus FREE venue decoration. Limited slots available!",
    highlights: ["10% off total package", "Free venue decoration", "Priority booking slot"],
    cta: "Reserve Your Date",
    href: "https://wa.me/2348036245880?text=Hi!%20I%27d%20like%20to%20book%20an%20event%20and%20claim%20the%2010%25%20discount.",
    ctaBg: "linear-gradient(135deg, #0891b2, #06b6d4)",
    ctaColor: "#fff",
    accent: "#22d3ee",
    glow: "rgba(6,182,212,0.12)",
  },
];

export default function SpecialOffers() {
  return (
    <section
      style={{
        padding: "100px 24px",
        background: "rgba(255,255,255,0.01)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(124,58,237,0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(251,191,36,0.05) 0%, transparent 50%)`,
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative" }}>
        {/* Header */}
        <AnimatedSection style={{ textAlign: "center", marginBottom: "60px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(251,191,36,0.1)",
              border: "1px solid rgba(251,191,36,0.3)",
              padding: "6px 16px",
              borderRadius: "100px",
              fontSize: "11px",
              letterSpacing: "0.15em",
              color: "#fbbf24",
              textTransform: "uppercase",
              fontWeight: 700,
              marginBottom: "20px",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: "#fbbf24",
                display: "inline-block",
                animation: "blink 1.5s ease-in-out infinite",
              }}
            />
            Limited Time Offers
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(36px, 6vw, 56px)",
              color: "#fff",
              marginBottom: "14px",
              lineHeight: 1,
            }}
          >
            CURRENT DEALS &{" "}
            <span className="gradient-text-gold">PACKAGES</span>
          </h2>
          <p style={{ color: "#64748b", fontSize: "15px", maxWidth: "480px", margin: "0 auto" }}>
            Exclusive offers designed to give you the best Cozy Vibes experience at great value.
          </p>
        </AnimatedSection>

        {/* Offer cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}
        >
          {offers.map((offer, i) => (
            <AnimatedSection key={offer.title} delay={i * 120}>
              <div
                className="card-hover"
                style={{
                  background: `rgba(255,255,255,0.03)`,
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "20px",
                  padding: "32px 28px",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  overflow: "hidden",
                  transition: "border-color 0.3s, box-shadow 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = offer.accent + "60";
                  e.currentTarget.style.boxShadow = `0 20px 60px ${offer.glow}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Glow blob */}
                <div
                  style={{
                    position: "absolute",
                    top: "-40px",
                    right: "-40px",
                    width: "140px",
                    height: "140px",
                    borderRadius: "50%",
                    background: offer.glow,
                    pointerEvents: "none",
                    filter: "blur(30px)",
                  }}
                />

                {/* Badge */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    background: offer.badgeBg + "25",
                    border: `1px solid ${offer.badgeBg}60`,
                    color: offer.accent,
                    padding: "4px 12px",
                    borderRadius: "100px",
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: "20px",
                    width: "fit-content",
                  }}
                >
                  <span
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "50%",
                      background: offer.accent,
                      display: "inline-block",
                    }}
                  />
                  {offer.badge}
                </div>

                {/* Emoji + Title */}
                <div style={{ fontSize: "36px", marginBottom: "12px" }}>{offer.emoji}</div>
                <h3
                  style={{
                    color: "#fff",
                    fontSize: "20px",
                    fontWeight: 800,
                    marginBottom: "12px",
                    lineHeight: 1.2,
                  }}
                >
                  {offer.title}
                </h3>
                <p
                  style={{
                    color: "#64748b",
                    fontSize: "14px",
                    lineHeight: 1.7,
                    marginBottom: "20px",
                    flexGrow: 1,
                  }}
                >
                  {offer.desc}
                </p>

                {/* Highlights */}
                <ul style={{ listStyle: "none", marginBottom: "20px" }}>
                  {offer.highlights.map((h) => (
                    <li
                      key={h}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        color: "#94a3b8",
                        fontSize: "13px",
                        padding: "6px 0",
                        borderBottom: "1px solid rgba(255,255,255,0.04)",
                      }}
                    >
                      <span style={{ color: offer.accent, fontSize: "12px", flexShrink: 0 }}>✓</span>
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Price if available */}
                {offer.price && (
                  <div
                    style={{
                      marginBottom: "16px",
                      fontSize: "22px",
                      fontWeight: 800,
                      color: offer.accent,
                    }}
                  >
                    {offer.price}
                  </div>
                )}

                {/* CTA */}
                <a
                  href={offer.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "block",
                    textAlign: "center",
                    background: offer.ctaBg,
                    color: offer.ctaColor,
                    padding: "13px",
                    borderRadius: "10px",
                    textDecoration: "none",
                    fontSize: "14px",
                    fontWeight: 700,
                    letterSpacing: "0.03em",
                    transition: "opacity 0.2s, transform 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = "0.9";
                    e.currentTarget.style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = "1";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {offer.cta} →
                </a>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Bottom note */}
        <AnimatedSection delay={400} style={{ textAlign: "center", marginTop: "40px" }}>
          <p style={{ color: "#475569", fontSize: "13px" }}>
            * Offers subject to availability. Contact us to confirm and reserve your slot.{" "}
            <a
              href="tel:+2348036245880"
              style={{ color: "#a855f7", textDecoration: "none", fontWeight: 600 }}
            >
              Call 0803 624 5880
            </a>
          </p>
        </AnimatedSection>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </section>
  );
}
