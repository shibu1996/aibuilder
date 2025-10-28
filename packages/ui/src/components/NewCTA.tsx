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
  bg: "https://picsum.photos/1200/500"
};

export default function NewCTA({
  title = template.title,
  subtitle = template.subtitle,
  buttonLabel = template.buttonLabel,
  buttonHref = template.buttonHref,
  bg = template.bg,
  __studio,
  __nodeId
}: {
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
  buttonHref?: string;
  bg?: string;
  __studio?: any;
  __nodeId?: string;
}) {
  const isSelected = __studio?.selectedId === __nodeId;
  const save = (k: string, v: string) => {
    if (__studio?.updateNodeProps && __nodeId) __studio.updateNodeProps(__nodeId, { [k]: v });
  };

  return (
    <section className="cta-section" style={{ backgroundImage: `url(${bg})` }}>
      <div className="cta-content">
        <h2
          contentEditable={isSelected}
          suppressContentEditableWarning
          onBlur={(e) => save("title", (e.currentTarget as HTMLElement).innerText)}
          className="cta-title"
        >
          {title}
        </h2>

        <p
          contentEditable={isSelected}
          suppressContentEditableWarning
          onBlur={(e) => save("subtitle", (e.currentTarget as HTMLElement).innerText)}
          className="cta-subtitle"
        >
          {subtitle}
        </p>

        <div style={{ marginTop: 20 }}>
          <a href={buttonHref} className="cta-button">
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
