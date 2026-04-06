"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What services do you offer?",
    a: "We offer three main services: Premium Lounge & Bar with cocktails, DJ, and VIP sections; Restaurant serving Nigerian and continental cuisine; and Shortlet/Lodging accommodation for daily, weekly, or monthly stays.",
  },
  {
    q: "Do I need a reservation for the lounge/restaurant?",
    a: "Walk-ins are always welcome! However, for groups of 5+ or special occasions, we recommend calling ahead to reserve a table and ensure we have the best setup ready for you.",
  },
  {
    q: "What are your room rates?",
    a: "Standard rooms from ₦15,000/night, Executive rooms from ₦20,000/night, VIP Couples Suites from ₦25,000/night. Weekly and monthly packages are available — call us for custom corporate rates.",
  },
  {
    q: "Can I book a room for just one night?",
    a: "Absolutely! We offer daily rates for short stays. Perfect for travelers passing through Lagos, event attendees, or couples looking for a special getaway.",
  },
  {
    q: "Do you host events and parties?",
    a: "Yes! We host birthdays, corporate events, private parties, and all kinds of celebrations. Contact us for custom event packages that include venue, decoration, food, drinks, DJ, and coordination.",
  },
  {
    q: "What's included in the shortlet rooms?",
    a: "All rooms include air conditioning, free WiFi, DSTV/cable TV, hot water, clean bedding, toiletries, 24/7 security, and power supply. Room service from our restaurant is also available.",
  },
  {
    q: "Is food available for room guests?",
    a: "Yes! Our restaurant serves guests staying in our shortlet rooms. You can enjoy breakfast, lunch, and dinner from our full menu. Room service is available during restaurant hours.",
  },
  {
    q: "What is your price range for dining?",
    a: "Meals start from ₦3,500. A full dining experience with drinks typically runs ₦20,000–₦30,000 per person depending on your selections. We have options for every budget.",
  },
  {
    q: "Do you have VIP sections in the lounge?",
    a: "Yes! We have exclusive VIP sections available for bottle service and private groups. We recommend reserving in advance, especially for weekends and special nights.",
  },
  {
    q: "Where are you located?",
    a: "We're at 94 Iju Road, beside Heritage Center, Ifako-Ijaiye, Lagos 101232. We're easy to find — just look for Heritage Center on Iju Road and we're right there!",
  },
  {
    q: "Is parking available?",
    a: "Yes, we have secure parking available for our guests on premises. Your vehicle's safety is important to us.",
  },
  {
    q: "Can corporate clients get special rates?",
    a: "Absolutely! We offer tailored corporate packages for accommodation, meetings, team events, and bulk bookings. Contact us directly to discuss your corporate needs.",
  },
  {
    q: "Do you have entertainment?",
    a: "Yes! We have great music, DJ performances, and a vibrant atmosphere perfect for entertainment lovers. Check with us for upcoming event nights and special entertainment schedules.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept cash, bank transfers, and POS (card payments). All major Nigerian banks are supported for transfers.",
  },
  {
    q: "How do I book a room or reserve a table?",
    a: "Simply call us at 0803 624 5880 or send us a WhatsApp message. You can also fill out the contact form on this page. We confirm reservations quickly — usually within the hour!",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      style={{
        padding: "100px 24px",
        borderTop: "1px solid rgba(255,255,255,0.04)",
        background: "rgba(10,15,30,0.5)",
      }}
    >
      <div style={{ maxWidth: "820px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <div
            style={{
              display: "inline-block",
              background: "rgba(20,184,166,0.1)",
              border: "1px solid rgba(20,184,166,0.3)",
              padding: "4px 14px",
              borderRadius: "100px",
              fontSize: "11px",
              letterSpacing: "0.15em",
              color: "#2dd4bf",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: "16px",
            }}
          >
            FAQ
          </div>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(32px, 5vw, 48px)", color: "#fff", marginBottom: "12px" }}
          >
            FREQUENTLY ASKED{" "}
            <span style={{ color: "#2dd4bf" }}>QUESTIONS</span>
          </h2>
          <p style={{ color: "#64748b", fontSize: "15px" }}>
            Everything you need to know about Cozy Vibes Vault
          </p>
        </div>

        {/* Accordion */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              style={{
                border: `1px solid ${openIndex === i ? "rgba(20,184,166,0.3)" : "rgba(255,255,255,0.07)"}`,
                borderRadius: "12px",
                overflow: "hidden",
                transition: "border-color 0.3s",
                background: openIndex === i ? "rgba(20,184,166,0.04)" : "rgba(255,255,255,0.02)",
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "18px 20px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  gap: "16px",
                }}
              >
                <span
                  style={{
                    color: openIndex === i ? "#2dd4bf" : "#e2e8f0",
                    fontSize: "14px",
                    fontWeight: 600,
                    lineHeight: 1.4,
                  }}
                >
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  style={{
                    color: openIndex === i ? "#2dd4bf" : "#64748b",
                    transform: openIndex === i ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.3s ease",
                    flexShrink: 0,
                  }}
                />
              </button>

              {openIndex === i && (
                <div
                  style={{
                    padding: "0 20px 18px",
                    color: "#94a3b8",
                    fontSize: "14px",
                    lineHeight: 1.7,
                  }}
                >
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "16px" }}>
            Still have questions? We&apos;re happy to help!
          </p>
          <a
            href="https://wa.me/2348036245880?text=Hi%20Cozy%20Vibes!%20I%20have%20a%20question."
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "#25d366",
              color: "#fff",
              padding: "12px 28px",
              borderRadius: "10px",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 700,
            }}
          >
            💬 Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
