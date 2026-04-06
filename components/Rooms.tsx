"use client";

const rooms = [
  {
    id: "standard",
    name: "Standard Room",
    emoji: "🛏️",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    price: "₦15,000",
    period: "/night",
    description: "Clean, comfortable accommodation perfect for solo travelers and short stays.",
    features: ["Queen/Twin Beds", "Air Conditioning", "En-suite Bathroom", "Free WiFi", "DSTV Included", "24/7 Security"],
    badge: "Best Value",
    badgeColor: "#22c55e",
    ctaColor: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
    ctaText: "#fff",
  },
  {
    id: "executive",
    name: "Executive Room",
    emoji: "⭐",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    price: "₦20,000",
    period: "/night",
    description: "Spacious and stylish with premium furnishings. Ideal for business travelers.",
    features: ["King-size Bed", "Work Desk Area", "Premium Furnishings", "Hot Water", "DSTV/Netflix", "Room Service"],
    badge: "Popular",
    badgeColor: "#7c3aed",
    ctaColor: "linear-gradient(135deg, #7c3aed, #6d28d9)",
    ctaText: "#fff",
  },
  {
    id: "vip",
    name: "VIP Couples Suite",
    emoji: "💎",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    price: "₦25,000",
    period: "/night",
    description: "Romantic and luxurious. The perfect couples' getaway with intimate ambiance.",
    features: ["King Bed + Premium Linens", "Romantic Setup", "Extra Privacy", "Toiletries Included", "Special Ambiance", "Concierge Service"],
    badge: "Luxury",
    badgeColor: "#fbbf24",
    ctaColor: "linear-gradient(135deg, #d97706, #fbbf24)",
    ctaText: "#0f172a",
  },
  {
    id: "weekly",
    name: "Weekly / Monthly",
    emoji: "📅",
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
    price: "Custom",
    period: "rates",
    description: "Flexible extended stays with all amenities. Perfect for corporate guests.",
    features: ["Extended Stay Discounts", "All Amenities Included", "Corporate Packages", "Flexible Arrangements", "Meal Plans Available", "Priority Booking"],
    badge: "Corporate",
    badgeColor: "#14b8a6",
    ctaColor: "linear-gradient(135deg, #0d9488, #14b8a6)",
    ctaText: "#fff",
  },
];

const amenities = [
  "✓ Air Conditioning",
  "✓ Free WiFi",
  "✓ DSTV / Cable TV",
  "✓ Hot Water",
  "✓ Clean Bedding",
  "✓ Toiletries",
  "✓ 24/7 Security",
  "✓ Power Supply",
  "✓ Room Service",
  "✓ Quiet Environment",
];

export default function Rooms() {
  return (
    <section
      id="rooms"
      style={{
        padding: "100px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "800px",
          height: "400px",
          background: "radial-gradient(ellipse, rgba(59,130,246,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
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
            🛏️ Shortlet & Lodging
          </div>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(36px, 6vw, 56px)", color: "#fff", marginBottom: "12px" }}
          >
            COMFORTABLE{" "}
            <span style={{ color: "#60a5fa" }}>SHORTLET ROOMS</span>
          </h2>
          <p style={{ color: "#64748b", fontSize: "15px", maxWidth: "500px", margin: "0 auto" }}>
            Your Home Away From Home in Lagos — Clean, cozy, and fully equipped for your comfort.
          </p>
        </div>

        {/* Room cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
            gap: "20px",
            marginBottom: "60px",
          }}
        >
          {rooms.map((room) => (
            <div
              key={room.id}
              className="card-hover"
              style={{
                borderRadius: "18px",
                overflow: "hidden",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {/* Image */}
              <div style={{ position: "relative", height: "190px", overflow: "hidden" }}>
                <img
                  src={room.image}
                  alt={room.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(10,15,30,0.8) 0%, transparent 60%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "12px",
                    right: "12px",
                    background: room.badgeColor,
                    color: room.id === "weekly" ? "#fff" : room.id === "vip" ? "#0f172a" : "#fff",
                    padding: "4px 10px",
                    borderRadius: "100px",
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                  }}
                >
                  {room.badge}
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                  <h3 style={{ color: "#fff", fontSize: "16px", fontWeight: 700 }}>
                    {room.emoji} {room.name}
                  </h3>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ color: "#fbbf24", fontSize: "18px", fontWeight: 800 }}>{room.price}</span>
                    <span style={{ color: "#64748b", fontSize: "11px", display: "block" }}>{room.period}</span>
                  </div>
                </div>
                <p style={{ color: "#64748b", fontSize: "12px", lineHeight: 1.6, marginBottom: "14px" }}>
                  {room.description}
                </p>
                <ul style={{ listStyle: "none", marginBottom: "16px" }}>
                  {room.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        color: "#94a3b8",
                        fontSize: "12px",
                        padding: "4px 0",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        borderBottom: "1px solid rgba(255,255,255,0.04)",
                      }}
                    >
                      <span style={{ color: "#60a5fa", fontSize: "10px" }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/2348036245880?text=Hello!%20I%27d%20like%20to%20book%20the%20${encodeURIComponent(room.name)}.%20Is%20it%20available?`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "block",
                    textAlign: "center",
                    background: room.ctaColor,
                    color: room.ctaText,
                    padding: "11px",
                    borderRadius: "9px",
                    textDecoration: "none",
                    fontSize: "13px",
                    fontWeight: 700,
                  }}
                >
                  Book This Room
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Amenities */}
        <div
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(59,130,246,0.15)",
            borderRadius: "20px",
            padding: "40px",
          }}
        >
          <h3
            className="font-display"
            style={{ fontSize: "28px", color: "#fff", marginBottom: "24px", textAlign: "center" }}
          >
            ALL ROOMS INCLUDE
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: "12px",
            }}
          >
            {amenities.map((a) => (
              <div
                key={a}
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  fontWeight: 500,
                  textAlign: "center",
                  padding: "10px",
                  background: "rgba(59,130,246,0.05)",
                  borderRadius: "8px",
                  border: "1px solid rgba(59,130,246,0.1)",
                }}
              >
                {a}
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "28px" }}>
            <p style={{ color: "#94a3b8", fontSize: "14px", marginBottom: "16px" }}>
              Perfect for travelers, corporate guests, couples, and event attendees!
            </p>
            <a
              href="https://wa.me/2348036245880?text=Hello!%20I%27d%20like%20to%20check%20room%20availability%20at%20Cozy%20Vibes%20Vault."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                background: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
                color: "#fff",
                padding: "13px 32px",
                borderRadius: "10px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 700,
              }}
            >
              Check Availability
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
