"use client";
import { useState } from "react";
import { Phone, MapPin, Mail, MessageCircle } from "lucide-react";

type FormData = {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  guests: string;
  message: string;
};

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    guests: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setLoading(true);

    // Build WhatsApp message from form data
    const msg = `Hello Cozy Vibes Vault!%0A%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AService: ${encodeURIComponent(form.service || "General Inquiry")}%0ADate: ${encodeURIComponent(form.date || "TBD")}%0AGuests/Rooms: ${encodeURIComponent(form.guests || "TBD")}%0AMessage: ${encodeURIComponent(form.message || "Please get in touch.")}`;

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.open(`https://wa.me/2348036245880?text=${msg}`, "_blank");
    }, 800);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px",
    padding: "12px 14px",
    color: "#e2e8f0",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    color: "#94a3b8",
    fontSize: "12px",
    fontWeight: 600,
    marginBottom: "6px",
    letterSpacing: "0.04em",
    textTransform: "uppercase",
  };

  return (
    <section
      id="contact"
      style={{
        padding: "100px 24px",
        background: "rgba(124,58,237,0.02)",
        borderTop: "1px solid rgba(124,58,237,0.1)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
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
            Get In Touch
          </div>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(36px, 6vw, 56px)", color: "#fff", marginBottom: "12px" }}
          >
            READY TO EXPERIENCE{" "}
            <span className="gradient-text">COZY VIBES?</span>
          </h2>
          <p style={{ color: "#64748b", fontSize: "15px" }}>
            Book a Table, Reserve a Room, or Plan Your Event — We respond fast!
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "48px",
          }}
        >
          {/* Contact info */}
          <div>
            <h3
              className="font-display"
              style={{ fontSize: "28px", color: "#fff", marginBottom: "28px" }}
            >
              CONTACT INFORMATION
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "36px" }}>
              {[
                {
                  icon: <MapPin size={18} />,
                  label: "Address",
                  value: "94 Iju Road, beside Heritage Center\nIfako-Ijaiye, Lagos 101232",
                  color: "#a855f7",
                  href: "https://maps.google.com/?q=94+Iju+Road+Ifako-Ijaiye+Lagos",
                },
                {
                  icon: <Phone size={18} />,
                  label: "Phone",
                  value: "0803 624 5880",
                  color: "#fbbf24",
                  href: "tel:+2348036245880",
                },
                {
                  icon: <MessageCircle size={18} />,
                  label: "WhatsApp",
                  value: "0803 624 5880",
                  color: "#25d366",
                  href: "https://wa.me/2348036245880",
                },
                {
                  icon: <Mail size={18} />,
                  label: "Email",
                  value: "info@cozyvibesvault.com",
                  color: "#60a5fa",
                  href: "mailto:info@cozyvibesvault.com",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === "Address" || item.label === "WhatsApp" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    gap: "14px",
                    alignItems: "flex-start",
                    textDecoration: "none",
                    padding: "16px",
                    background: "rgba(255,255,255,0.02)",
                    borderRadius: "12px",
                    border: "1px solid rgba(255,255,255,0.06)",
                    transition: "border-color 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = item.color + "50"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; }}
                >
                  <div
                    style={{
                      width: "38px",
                      height: "38px",
                      borderRadius: "10px",
                      background: item.color + "20",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: item.color,
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ color: "#64748b", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
                      {item.label}
                    </div>
                    <div style={{ color: "#e2e8f0", fontSize: "14px", lineHeight: 1.5, whiteSpace: "pre-line" }}>
                      {item.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Quick action buttons */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <a
                href="tel:+2348036245880"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
                  color: "#fff",
                  padding: "13px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: 700,
                }}
              >
                <Phone size={16} /> Call: 0803 624 5880
              </a>
              <a
                href="https://wa.me/2348036245880?text=Hi%20Cozy%20Vibes%20Vault!%20I%27d%20like%20to%20make%20a%20booking."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  background: "#25d366",
                  color: "#fff",
                  padding: "13px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: 700,
                }}
              >
                <MessageCircle size={16} /> WhatsApp Us
              </a>
              <a
                href="https://maps.google.com/?q=94+Iju+Road+Ifako-Ijaiye+Lagos"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "#94a3b8",
                  padding: "13px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                <MapPin size={16} /> Get Directions
              </a>
            </div>
          </div>

          {/* Booking form */}
          <div>
            <h3
              className="font-display"
              style={{ fontSize: "28px", color: "#fff", marginBottom: "28px" }}
            >
              QUICK BOOKING FORM
            </h3>

            {submitted ? (
              <div
                style={{
                  background: "rgba(37,211,102,0.08)",
                  border: "1px solid rgba(37,211,102,0.3)",
                  borderRadius: "16px",
                  padding: "40px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "48px", marginBottom: "16px" }}>✅</div>
                <h4 style={{ color: "#4ade80", fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}>
                  Booking Request Sent!
                </h4>
                <p style={{ color: "#94a3b8", fontSize: "14px", lineHeight: 1.7 }}>
                  Your request has been sent via WhatsApp. We'll confirm your booking shortly. Thank you for choosing Cozy Vibes Vault!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  style={{
                    marginTop: "20px",
                    background: "transparent",
                    border: "1px solid rgba(255,255,255,0.2)",
                    color: "#94a3b8",
                    padding: "10px 24px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "13px",
                  }}
                >
                  Make Another Booking
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div>
                    <label style={labelStyle}>Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "#7c3aed")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Phone *</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="08XXXXXXXXX"
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "#7c3aed")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                    />
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Email</label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = "#7c3aed")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Service Needed</label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    style={{ ...inputStyle, cursor: "pointer" }}
                    onFocus={(e) => (e.target.style.borderColor = "#7c3aed")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                  >
                    <option value="" style={{ background: "#1e293b" }}>Select a service...</option>
                    <option value="Table Reservation" style={{ background: "#1e293b" }}>🍸 Table Reservation (Lounge/Restaurant)</option>
                    <option value="Room Booking" style={{ background: "#1e293b" }}>🛏️ Room Booking (Shortlet)</option>
                    <option value="Event Planning" style={{ background: "#1e293b" }}>🎉 Event Planning</option>
                    <option value="General Inquiry" style={{ background: "#1e293b" }}>💬 General Inquiry</option>
                  </select>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div>
                    <label style={labelStyle}>Date Needed</label>
                    <input
                      name="date"
                      type="date"
                      value={form.date}
                      onChange={handleChange}
                      style={{ ...inputStyle, colorScheme: "dark" }}
                      onFocus={(e) => (e.target.style.borderColor = "#7c3aed")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Guests / Rooms</label>
                    <input
                      name="guests"
                      value={form.guests}
                      onChange={handleChange}
                      placeholder="e.g. 4 guests"
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "#7c3aed")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                    />
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Special Requests / Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us more about what you need..."
                    rows={4}
                    style={{ ...inputStyle, resize: "vertical" }}
                    onFocus={(e) => (e.target.style.borderColor = "#7c3aed")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={loading || !form.name || !form.phone}
                  style={{
                    background:
                      form.name && form.phone
                        ? "linear-gradient(135deg, #7c3aed, #3b82f6)"
                        : "rgba(255,255,255,0.05)",
                    color: form.name && form.phone ? "#fff" : "#64748b",
                    border: "none",
                    padding: "14px",
                    borderRadius: "10px",
                    fontSize: "15px",
                    fontWeight: 700,
                    cursor: form.name && form.phone ? "pointer" : "not-allowed",
                    transition: "all 0.2s",
                    letterSpacing: "0.03em",
                  }}
                >
                  {loading ? "Sending..." : "📤 Submit Booking Request"}
                </button>

                <p style={{ color: "#475569", fontSize: "12px", textAlign: "center" }}>
                  Submitting opens WhatsApp with your request pre-filled — or call us directly at{" "}
                  <a href="tel:+2348036245880" style={{ color: "#a855f7", textDecoration: "none" }}>
                    0803 624 5880
                  </a>
                </p>
              </div>
            )}
          </div>

          {/* Map + Why Book */}
          <div>
            <h3
              className="font-display"
              style={{ fontSize: "28px", color: "#fff", marginBottom: "20px" }}
            >
              FIND US
            </h3>

            {/* Embedded map placeholder */}
            <div
              style={{
                borderRadius: "16px",
                overflow: "hidden",
                marginBottom: "20px",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <iframe
                title="Cozy Vibes Vault Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.3!2d3.3360!3d6.6312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b90!2sIju%20Road%20Ifako-Ijaiye%20Lagos!5e0!3m2!1sen!2sng!4v1"
                width="100%"
                height="220"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "14px",
                padding: "20px",
              }}
            >
              <h4 style={{ color: "#fbbf24", fontSize: "14px", fontWeight: 700, marginBottom: "14px" }}>
                Why Book With Us
              </h4>
              {[
                "3-in-1 convenience — eat, drink, vibe, stay",
                "Perfect for young professionals & couples",
                "Great for corporate clients & groups",
                "Event hosting with full coordination",
                "Clean, comfortable shortlet rooms",
                "Prime Iju Road, Lagos location",
              ].map((item) => (
                <div
                  key={item}
                  style={{
                    color: "#94a3b8",
                    fontSize: "13px",
                    padding: "6px 0",
                    borderBottom: "1px solid rgba(255,255,255,0.04)",
                    display: "flex",
                    gap: "8px",
                    alignItems: "flex-start",
                  }}
                >
                  <span style={{ color: "#7c3aed", flexShrink: 0 }}>✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
