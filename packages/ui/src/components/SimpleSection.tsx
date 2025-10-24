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
    <section style={{ padding: 48, backgroundImage: `url(${bg})`, backgroundSize: "cover", backgroundPosition: "center", color: "#fff", borderRadius: 12 }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 16px", textAlign: "center", background: "rgba(0,0,0,0.35)", paddingTop: 32, paddingBottom: 32, borderRadius: 8 }}>
        <h2 contentEditable={isSelected} suppressContentEditableWarning onBlur={(e)=> save("heading", (e.currentTarget as HTMLElement).innerText)} style={{ margin: 0, fontSize: 32, fontWeight: 800 }}>{heading}</h2>
        <p contentEditable={isSelected} suppressContentEditableWarning onBlur={(e)=> save("subheading", (e.currentTarget as HTMLElement).innerText)} style={{ marginTop: 8, opacity: 0.9 }}>{subheading}</p>
      </div>
    </section>
  );
}