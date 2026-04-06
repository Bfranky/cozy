"use client";

const drinkCategories = [
  {
    title: "Cocktails & Signatures",
    items: ["Signature Mojito", "Lagos Sunset", "Purple Rain", "Passion Twist", "Mango Tango"],
    icon: "🍹",
  },
  {
    title: "Premium Spirits",
    items: ["Hennessy", "Johnnie Walker", "Grey Goose Vodka", "Bacardi Rum", "Jack Daniel's"],
    icon: "🥃",
  },
  {
    title: "Wines & Champagne",
    items: ["Rosé Selection", "Red & White Wines", "Moët & Chandon", "Prosecco", "House Champagne"],
    icon: "🍷",
  },
  {
    title: "Beer & Non-Alcoholic",
    items: ["Heineken", "Guinness Stout", "Star Lager", "Fresh Juices", "Mocktails"],
    icon: "🍺",
  },
];

export default function Lounge() {
  return (
    <section
      id="lounge"
      style={{
        padding: "100px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "-200px",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "60px" }}>
          <div
            style={{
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
            }}
          >
            🍸 Lounge & Bar
          </div>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(36px, 6vw, 56px)", color: "#fff", marginBottom: "12px" }}
          >
            THE LOUNGE{" "}
            <span style={{ color: "#a855f7" }}>EXPERIENCE</span>
          </h2>
          <p style={{ color: "#64748b", fontSize: "15px", maxWidth: "500px" }}>
            Unwind with premium drinks in a vibrant atmosphere with great music, VIP sections, and entertainment that keeps the vibes going.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "32px",
            alignItems: "start",
          }}
        >
          {/* Image */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                borderRadius: "20px",
                overflow: "hidden",
                height: "450px",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=800&q=80"
                alt="Cozy Vibes Lounge"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(10,15,30,0.8) 0%, transparent 50%)",
                  borderRadius: "20px",
                }}
              />
            </div>

            {/* Overlay card */}
            <div
              style={{
                position: "absolute",
                bottom: "20px",
                left: "20px",
                right: "20px",
                background: "rgba(10,15,30,0.9)",
                backdropFilter: "blur(20px)",
                borderRadius: "12px",
                padding: "16px 20px",
                border: "1px solid rgba(124,58,237,0.3)",
              }}
            >
              <div style={{ display: "flex", gap: "20px", justifyContent: "space-around" }}>
                {[
                  { label: "VIP Sections", icon: "👑" },
                  { label: "Live DJ", icon: "🎵" },
                  { label: "Happy Hour", icon: "⏰" },
                ].map((item) => (
                  <div key={item.label} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: "20px", marginBottom: "4px" }}>{item.icon}</div>
                    <div style={{ color: "#94a3b8", fontSize: "11px" }}>{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Drink Menu */}
          <div>
            <h3
              className="font-serif"
              style={{ fontSize: "22px", color: "#fbbf24", marginBottom: "24px", fontStyle: "italic" }}
            >
              Our Bar Selection
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {drinkCategories.map((cat) => (
                <div
                  key={cat.title}
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    borderRadius: "12px",
                    padding: "16px 20px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      marginBottom: "10px",
                    }}
                  >
                    <span style={{ fontSize: "18px" }}>{cat.icon}</span>
                    <span style={{ color: "#e2e8f0", fontWeight: 600, fontSize: "14px" }}>
                      {cat.title}
                    </span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        style={{
                          background: "rgba(124,58,237,0.1)",
                          border: "1px solid rgba(124,58,237,0.2)",
                          color: "#c4b5fd",
                          padding: "3px 10px",
                          borderRadius: "100px",
                          fontSize: "12px",
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "12px", marginTop: "28px" }}>
              <a
                href="#contact"
                style={{
                  flex: 1,
                  textAlign: "center",
                  background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
                  color: "#fff",
                  padding: "13px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: 700,
                }}
              >
                Book Your Table
              </a>
              <a
                href="https://wa.me/2348036245880?text=Hi%20Cozy%20Vibes!%20I%27d%20like%20to%20book%20a%20table%20for%20the%20lounge."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  flex: 1,
                  textAlign: "center",
                  background: "#25d366",
                  color: "#fff",
                  padding: "13px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: 700,
                }}
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
