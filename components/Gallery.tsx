"use client";
import { useState } from "react";
import { X } from "lucide-react";

const categories = ["All", "Lounge", "Food", "Rooms", "Events"];

const photos = [
  { src: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=600&q=80", cat: "Lounge", label: "Premium Lounge Bar" },
  { src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80", cat: "Lounge", label: "Cocktail Bar" },
  { src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&q=80", cat: "Lounge", label: "VIP Section" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80", cat: "Food", label: "Signature Dishes" },
  { src: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80", cat: "Food", label: "Nigerian Cuisine" },
  { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80", cat: "Food", label: "Restaurant Ambiance" },
  { src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80", cat: "Rooms", label: "Standard Room" },
  { src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80", cat: "Rooms", label: "Executive Suite" },
  { src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80", cat: "Rooms", label: "VIP Couples Suite" },
  { src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80", cat: "Events", label: "Birthday Celebration" },
  { src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80", cat: "Events", label: "Corporate Events" },
  { src: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=600&q=80", cat: "Events", label: "DJ Night" },
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = activeTab === "All" ? photos : photos.filter((p) => p.cat === activeTab);

  return (
    <section
      id="gallery"
      style={{ padding: "100px 24px", position: "relative", overflow: "hidden" }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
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
            📸 Gallery
          </div>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(36px, 6vw, 56px)", color: "#fff", marginBottom: "12px" }}
          >
            EXPERIENCE THE{" "}
            <span className="gradient-text">VIBES</span>
          </h2>
          <p style={{ color: "#64748b", fontSize: "15px" }}>
            A glimpse into Lagos&apos; ultimate lifestyle destination
          </p>
        </div>

        {/* Filter tabs */}
        <div style={{ display: "flex", gap: "8px", justifyContent: "center", marginBottom: "36px", flexWrap: "wrap" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              style={{
                padding: "8px 20px",
                borderRadius: "100px",
                border: activeTab === cat ? "1px solid #7c3aed" : "1px solid rgba(255,255,255,0.1)",
                background: activeTab === cat ? "rgba(124,58,237,0.2)" : "transparent",
                color: activeTab === cat ? "#a855f7" : "#64748b",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Photo grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "16px",
          }}
        >
          {filtered.map((photo, i) => (
            <div
              key={i}
              onClick={() => setLightbox(photo.src)}
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                height: "220px",
                cursor: "pointer",
                position: "relative",
              }}
            >
              <img
                src={photo.src}
                alt={photo.label}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.5s ease",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.08)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(10,15,30,0)",
                  transition: "background 0.3s",
                  display: "flex",
                  alignItems: "flex-end",
                  padding: "12px",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(10,15,30,0.6)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(10,15,30,0)"; }}
              >
                <span
                  style={{
                    color: "#fff",
                    fontSize: "13px",
                    fontWeight: 600,
                    opacity: 0,
                    transition: "opacity 0.3s",
                  }}
                >
                  {photo.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "16px" }}>
            Follow us for daily vibes! Tag us in your photos 📸
          </p>
          <a
            href="https://wa.me/2348036245880?text=Hi!%20I%20saw%20your%20photos%20and%20I%27d%20like%20to%20visit%20Cozy%20Vibes%20Vault!"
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
            Plan Your Visit
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.92)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <button
            onClick={() => setLightbox(null)}
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              background: "rgba(255,255,255,0.1)",
              border: "none",
              color: "#fff",
              borderRadius: "50%",
              width: "40px",
              height: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <X size={20} />
          </button>
          <img
            src={lightbox}
            alt="Gallery"
            style={{
              maxWidth: "90vw",
              maxHeight: "85vh",
              borderRadius: "12px",
              objectFit: "contain",
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
