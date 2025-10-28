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
    <section className="cta-section gradient-bg" style={style}>
      <div className="cta-content">
        <h2 className="cta-title" contentEditable={isSelected} suppressContentEditableWarning onBlur={(e)=>save('title', (e.currentTarget as HTMLElement).innerText)}>{title}</h2>
        <p className="cta-subtitle" contentEditable={isSelected} suppressContentEditableWarning onBlur={(e)=>save('description', (e.currentTarget as HTMLElement).innerText)}>{description}</p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", alignItems: "center", flexWrap: "wrap" }}>
          <a href={`tel:${phoneNumber}`} className="cta-button shadow-theme" style={{ background: "linear-gradient(90deg,#f59e0b,#ef4444,#ec4899)" }}>
            <span style={{ fontSize: 12, opacity: 0.9, letterSpacing: 0.5 }}>EMERGENCY CALL</span>
            <span style={{ fontSize: 20 }} contentEditable={isSelected} suppressContentEditableWarning onBlur={(e)=>save('phoneNumber', (e.currentTarget as HTMLElement).innerText)}>{phoneNumber}</span>
          </a>
          <a href={bookHref} className="cta-button shadow-theme bg-primary">
            <span>BOOK ONLINE</span>
            <span style={{ fontSize: 18, fontWeight: 900 }}>Schedule Service</span>
          </a>
        </div>

        {!!badges?.length && (
          <div style={{ marginTop: 20, display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", opacity: 0.9 }}>
            {badges.map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div className={`trust-dot-${(i % 3) + 1}`} style={{ width: 8, height: 8, borderRadius: 999 }} />
                <span className="trust-text" style={{ fontSize: 14, fontWeight: 600 }}>{b}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
