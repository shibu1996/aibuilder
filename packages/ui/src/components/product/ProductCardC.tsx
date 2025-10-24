"use client";
import React from "react";
import type { Product } from "./ProductCardA";

export default function ProductCardC({ product }: { product: Product }){
  return (
    <div style={{ border: "1px dashed #d1d5db", borderRadius: 16, padding: 12, background: "#fff" }}>
      <div style={{ display: "grid", gridTemplateColumns: "96px 1fr", gap: 12, alignItems: "center" }}>
        <div style={{ width: 96, height: 96, background: "#f3f4f6", borderRadius: 12, overflow: "hidden" }}>
          <img src={product.thumbnail || product.images?.[0] || ""} alt={product.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
            <h4 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>{product.title}</h4>
            <div style={{ fontWeight: 900 }}>${product.price.toFixed(2)}</div>
          </div>
          <div style={{ marginTop: 6, fontSize: 12, color: "#6b7280" }}>{product.brand || product.category}</div>
          <div style={{ marginTop: 8, fontSize: 12, background: "#f3f4f6", display: "inline-block", padding: "4px 8px", borderRadius: 999 }}>⭐ {product.rating ?? "—"}</div>
        </div>
      </div>
    </div>
  );
}
