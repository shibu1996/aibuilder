import React from "react";
import { useDraggable } from "@dnd-kit/core";

function TemplateItem({ type }: { type: string }) {
  const { attributes, listeners, setNodeRef } = useDraggable({ id: `tpl_${type}`, data: { type } });
  return (
    <div ref={setNodeRef} {...listeners} {...attributes} style={{ padding: 8, border: "1px solid #e5e7eb", borderRadius: 8, marginBottom: 8, cursor: "grab", background: "#fff" }}>
      {type}
    </div>
  );
}

export default function Palette() {
  return (
    <div>
      <h3>Templates</h3>
      <TemplateItem type="HeroClassic" />
      <TemplateItem type="HeroSplit" />
      <TemplateItem type="CTASection" />
      <TemplateItem type="ProductGrid" />
      <TemplateItem type="SimpleSection" />
      <TemplateItem type="NewCTA" />
      <TemplateItem type="TermsConditions" />
      <TemplateItem type="ListBlogs" />
      <TemplateItem type="NewBlogs" />
      <TemplateItem type="Calendar" />
    </div>
  );
}
