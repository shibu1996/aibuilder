"use client";
import React from "react";
import type { Product } from "./ProductCardA";

export default function ProductCardE({ product }: { product: Product }){
  return (
    <div style={{ borderRadius: 20, background: "#ffffff", boxShadow: "0 12px 30px rgba(17,24,39,0.1)", overflow: "hidden" }}>
      <div style={{ position: "relative" }}>
        <img src={product.thumbnail || product.images?.[0] || ""} alt={product.title} style={{ width: "100%", height: 220, objectFit: "cover" }} />
        <div style={{ position: "absolute", top: 12, left: 12, background: "#111827", color: "#fff", padding: "4px 10px", borderRadius: 999, fontSize: 12 }}>{product.brand || product.category}</div>
      </div>
      <div style={{ padding: 16 }}>
        <h4 style={{ margin: 0, fontSize: 16, fontWeight: 900 }}>{product.title}</h4>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, alignItems: "center" }}>
          <div style={{ fontSize: 18, fontWeight: 900, color: "#0ea5e9" }}>${product.price.toFixed(2)}</div>
          <button style={{ padding: "10px 14px", borderRadius: 12, border: "1px solid #e5e7eb", background: "#fff", cursor: "pointer", fontWeight: 700 }}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
