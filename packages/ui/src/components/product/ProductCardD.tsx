"use client";
import React from "react";
import type { Product } from "./ProductCardA";

export default function ProductCardD({ product }: { product: Product }){
  return (
    <div style={{ borderRadius: 16, overflow: "hidden", background: "#0f172a", color: "#e5e7eb", boxShadow: "0 10px 30px rgba(0,0,0,0.4)" }}>
      <div style={{ position: "relative", paddingTop: "55%", background: "linear-gradient(135deg,#1e293b,#334155)" }}>
        <img src={product.thumbnail || product.images?.[0] || ""} alt={product.title} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.9 }} />
      </div>
      <div style={{ padding: 16 }}>
        <h4 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>{product.title}</h4>
        <div style={{ marginTop: 6, fontSize: 13, opacity: 0.8 }}>{product.description?.slice(0, 80)}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
          <div style={{ fontWeight: 900, fontSize: 18 }}>${product.price.toFixed(2)}</div>
          <div style={{ fontSize: 12, background: "rgba(255,255,255,0.08)", padding: "4px 8px", borderRadius: 999 }}>⭐ {product.rating ?? "—"}</div>
        </div>
      </div>
    </div>
  );
}
