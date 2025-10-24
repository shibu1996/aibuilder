"use client";
import React from "react";

export interface CTASectionProps {
  title?: string;
  description?: string;
  phoneNumber?: string;
  bookHref?: string;
  badges?: string[];
  style?: React.CSSProperties;
}

export default function CTASection({
  title = "Need help right now?",
  description = "Fast, friendly, and professional service. Call us or book online.",
  phoneNumber = "+1 (555) 000-0000",
  bookHref = "/contact",
  badges = ["24/7 Available", "Licensed & Insured", "Same Day Service"],
  style
}: CTASectionProps) {
  const maybe = (props: any) => props as any;
  const __studio = maybe((arguments as any)[0]).__studio;
  const __nodeId = maybe((arguments as any)[0]).__nodeId;
  const isSelected = __studio?.selectedId === __nodeId;
  const save = (key: string, value: string) => { if(__studio?.updateNodeProps && __nodeId) __studio.updateNodeProps(__nodeId, { [key]: value }); };

  return (
    <section style={{ padding: "80px 0", color: "#fff", background: "linear-gradient(135deg,#1e1b4b,#0ea5e9)", ...style }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 16px", textAlign: "center" }}>
        <h2 style={{ fontSize: 36, fontWeight: 800, margin: "0 0 16px" }} contentEditable={isSelected} suppressContentEditableWarning onBlur={(e)=>save('title', (e.currentTarget as HTMLElement).innerText)}>{title}</h2>
        <p style={{ fontSize: 18, opacity: 0.9, margin: "0 auto 28px", maxWidth: 720 }} contentEditable={isSelected} suppressContentEditableWarning onBlur={(e)=>save('description', (e.currentTarget as HTMLElement).innerText)}>{description}</p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", alignItems: "center", flexWrap: "wrap" }}>
          <a href={`tel:${phoneNumber}`} style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "18px 28px", borderRadius: 16, background: "linear-gradient(90deg,#f59e0b,#ef4444,#ec4899)", color: "#fff", textDecoration: "none", fontWeight: 800, boxShadow: "0 10px 30px rgba(0,0,0,0.25)" }}>
            <span style={{ fontSize: 12, opacity: 0.9, letterSpacing: 0.5 }}>EMERGENCY CALL</span>
            <span style={{ fontSize: 20 }} contentEditable={isSelected} suppressContentEditableWarning onBlur={(e)=>save('phoneNumber', (e.currentTarget as HTMLElement).innerText)}>{phoneNumber}</span>
          </a>
          <a href={bookHref} style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "18px 28px", borderRadius: 16, background: "#fff", color: "#111827", border: "2px solid rgba(59,130,246,0.3)", fontWeight: 800, textDecoration: "none", boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}>
            <span>BOOK ONLINE</span>
            <span style={{ fontSize: 18, fontWeight: 900 }}>Schedule Service</span>
          </a>
        </div>

        {!!badges?.length && (
          <div style={{ marginTop: 20, display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", opacity: 0.9 }}>
            {badges.map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: 999, background: ["#22c55e","#60a5fa","#facc15"][i % 3] }} />
                <span style={{ fontSize: 14, fontWeight: 600 }}>{b}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
