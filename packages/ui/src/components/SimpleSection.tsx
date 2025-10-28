"use client";
import React from "react";

// Provide optional `template` metadata so the builder can auto-create a template entry.
export const template = {
  heading: "Welcome to our site",
  subheading: "A concise description goes here",
  bg: "https://picsum.photos/1200/400"
};

export default function SimpleSection({
  heading = template.heading,
  subheading = template.subheading,
  bg = template.bg,
  __studio,
  __nodeId
}: {
  heading?: string;
  subheading?: string;
  bg?: string;
  __studio?: any;
  __nodeId?: string;
}) {
  const isSelected = __studio?.selectedId === __nodeId;
  const save = (k: string, v: string) => { if (__studio?.updateNodeProps && __nodeId) __studio.updateNodeProps(__nodeId, { [k]: v }); };

  return (
    <section className="cta-section" style={{ backgroundImage: `url(${bg})` }}>
      <div className="cta-content">
        <h2 className="cta-title" contentEditable={isSelected} suppressContentEditableWarning onBlur={(e)=> save("heading", (e.currentTarget as HTMLElement).innerText)}>{heading}</h2>
        <p className="cta-subtitle" contentEditable={isSelected} suppressContentEditableWarning onBlur={(e)=> save("subheading", (e.currentTarget as HTMLElement).innerText)}>{subheading}</p>
      </div>
    </section>
  );
}