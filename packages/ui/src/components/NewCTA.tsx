"use client";
import React from "react";

/**
 * Export `template` so builder can auto-use default props if configured.
 * Filename => component type: NewCTA.tsx -> type "NewCTA"
 */
export const template = {
  title: "Call to Action",
  subtitle: "Fast friendly service",
  buttonLabel: "Book Now",
  buttonHref: "/book",
  bg: "https://picsum.photos/1200/500",
  accent: "#06b6d4"
};

export default function NewCTA({
  title = template.title,
  subtitle = template.subtitle,
  buttonLabel = template.buttonLabel,
  buttonHref = template.buttonHref,
  bg = template.bg,
  accent = template.accent,
  __studio,
  __nodeId
}: {
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
  buttonHref?: string;
  bg?: string;
  accent?: string;
  __studio?: any;
  __nodeId?: string;
}) {
  const isSelected = __studio?.selectedId === __nodeId;
  const save = (k: string, v: string) => {
    if (__studio?.updateNodeProps && __nodeId) __studio.updateNodeProps(__nodeId, { [k]: v });
  };

  return (
    <section style={{ padding: 48, backgroundImage: `url(${bg})`, backgroundSize: "cover", backgroundPosition: "center", borderRadius: 12 }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 16px", textAlign: "center", background: "rgba(0,0,0,0.35)", paddingTop: 32, paddingBottom: 32, borderRadius: 8, color: "#fff" }}>
        <h2
          contentEditable={isSelected}
          suppressContentEditableWarning
          onBlur={(e) => save("title", (e.currentTarget as HTMLElement).innerText)}
          style={{ margin: 0, fontSize: 32, fontWeight: 800 }}
        >
          {title}
        </h2>

        <p
          contentEditable={isSelected}
          suppressContentEditableWarning
          onBlur={(e) => save("subtitle", (e.currentTarget as HTMLElement).innerText)}
          style={{ marginTop: 8, opacity: 0.95 }}
        >
          {subtitle}
        </p>

        <div style={{ marginTop: 20 }}>
          <a href={buttonHref} style={{ display: "inline-block", padding: "14px 24px", borderRadius: 10, background: accent, color: "#fff", textDecoration: "none", fontWeight: 800 }}>
            <span
              contentEditable={isSelected}
              suppressContentEditableWarning
              onBlur={(e) => save("buttonLabel", (e.currentTarget as HTMLElement).innerText)}
            >
              {buttonLabel}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}