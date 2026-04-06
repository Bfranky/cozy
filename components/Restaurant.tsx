"use client";
import { useState } from "react";

const menuCategories = [
  {
    id: "nigerian",
    icon: "🍛",
    label: "Nigerian Classics",
    items: [
      { name: "Jollof Rice + Protein", price: "₦5,500", desc: "Classic Nigerian jollof with your choice of chicken, fish or beef" },
      { name: "Fried Rice Special", price: "₦5,500", desc: "Perfectly seasoned with mixed vegetables and protein" },
      { name: "Native Soups & Swallows", price: "₦5,000", desc: "Egusi, Ogbono, Ofe Onugbu with eba, pounded yam or semovita" },
      { name: "Pepper Soup", price: "₦6,000", desc: "Assorted meat, fish, or goat meat in spicy broth" },
      { name: "Ofada Rice & Sauce", price: "₦5,000", desc: "Authentic ofada with rich ayamase sauce" },
    ],
  },
  {
    id: "grills",
    icon: "🍗",
    label: "Grills & BBQ",
    items: [
      { name: "Grilled Chicken (Full)", price: "₦8,000", desc: "Whole grilled chicken with sides" },
      { name: "Grilled Fish", price: "₦9,500", desc: "Fresh croaker, tilapia or catfish — your choice" },
      { name: "BBQ Ribs", price: "₦12,000", desc: "Tender fall-off-the-bone ribs with smoky BBQ sauce" },
      { name: "Suya Platter", price: "₦5,500", desc: "Spiced skewers with onions and tomatoes" },
      { name: "Mixed Grill Platter", price: "₦15,000", desc: "Chicken, beef, fish and sausage combo" },
    ],
  },
  {
    id: "seafood",
    icon: "🦐",
    label: "Seafood Specials",
    items: [
      { name: "Grilled Prawns", price: "₦11,000", desc: "Jumbo prawns grilled with garlic butter" },
      { name: "Pepper Prawns", price: "₦11,500", desc: "Spicy Nigerian style prawns" },
      { name: "Seafood Pasta", price: "₦9,500", desc: "Mixed seafood in creamy or tomato sauce" },
      { name: "Calamari", price: "₦8,000", desc: "Crispy fried squid with dipping sauce" },
    ],
  },
  {
    id: "continental",
    icon: "🍝",
    label: "Continental",
    items: [
      { name: "Pasta (Bolognese/Carbonara)", price: "₦7,500", desc: "Classic Italian pasta dishes" },
      { name: "Burger & Fries", price: "₦6,500", desc: "Juicy beef or chicken burger with crispy fries" },
      { name: "Chicken Wings", price: "₦6,000", desc: "Buffalo or BBQ glazed wings" },
      { name: "Shawarma", price: "₦3,500", desc: "Grilled meat wrapped in pita with veggies" },
    ],
  },
  {
    id: "smallchops",
    icon: "🥘",
    label: "Small Chops",
    items: [
      { name: "Small Chops Platter", price: "₦8,000", desc: "Spring rolls, samosas, puff puff, chicken wings" },
      { name: "Spring Rolls (10 pcs)", price: "₦4,500", desc: "Crispy vegetable or meat filled rolls" },
      { name: "Puff Puff (20 pcs)", price: "₦2,500", desc: "Soft Nigerian doughnuts" },
      { name: "Party Platter", price: "₦15,000", desc: "Mixed assortment for groups" },
    ],
  },
];

export default function Restaurant() {
  const [activeTab, setActiveTab] = useState("nigerian");

  const activeCategory = menuCategories.find((c) => c.id === activeTab)!;

  return (
    <section
      id="restaurant"
      style={{
        padding: "100px 24px",
        background: "rgba(251,191,36,0.02)",
        borderTop: "1px solid rgba(251,191,36,0.08)",
        borderBottom: "1px solid rgba(251,191,36,0.08)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          right: "-200px",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(251,191,36,0.06) 0%, transparent 70%)",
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
            🍽️ Restaurant
          </div>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(36px, 6vw, 56px)", color: "#fff", marginBottom: "12px" }}
          >
            DELICIOUS DINING AT{" "}
            <span className="gradient-text-gold">COZY VIBES</span>
          </h2>
          <p style={{ color: "#64748b", fontSize: "15px" }}>
            From Nigerian Favorites to Continental Delights • Meals from{" "}
            <span style={{ color: "#fbbf24", fontWeight: 600 }}>₦3,500</span>
          </p>
        </div>

        {/* Hero image + tabs layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "40px",
            alignItems: "start",
          }}
        >
          {/* Food image */}
          <div style={{ borderRadius: "20px", overflow: "hidden", height: "480px" }}>
            <img
              src="https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80"
              alt="Nigerian Food"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>

          {/* Menu tabs */}
          <div>
            {/* Tab buttons */}
            <div
              style={{
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
                marginBottom: "24px",
              }}
            >
              {menuCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: activeTab === cat.id ? "1px solid #fbbf24" : "1px solid rgba(255,255,255,0.1)",
                    background: activeTab === cat.id ? "rgba(251,191,36,0.15)" : "transparent",
                    color: activeTab === cat.id ? "#fbbf24" : "#64748b",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s",
                    letterSpacing: "0.03em",
                  }}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>

            {/* Menu items */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {activeCategory.items.map((item) => (
                <div
                  key={item.name}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    padding: "14px 18px",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    borderRadius: "10px",
                    gap: "16px",
                    transition: "border-color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(251,191,36,0.3)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)")}
                >
                  <div>
                    <div style={{ color: "#e2e8f0", fontWeight: 600, fontSize: "14px", marginBottom: "4px" }}>
                      {item.name}
                    </div>
                    <div style={{ color: "#64748b", fontSize: "12px" }}>{item.desc}</div>
                  </div>
                  <div
                    style={{
                      color: "#fbbf24",
                      fontWeight: 700,
                      fontSize: "14px",
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    {item.price}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
              <a
                href="#contact"
                style={{
                  flex: 1,
                  textAlign: "center",
                  background: "linear-gradient(135deg, #d97706, #fbbf24)",
                  color: "#0f172a",
                  padding: "13px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: 700,
                }}
              >
                Make Reservation
              </a>
              <a
                href="https://wa.me/2348036245880?text=Hi!%20I%27d%20like%20to%20make%20a%20dining%20reservation."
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
                WhatsApp Order
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
