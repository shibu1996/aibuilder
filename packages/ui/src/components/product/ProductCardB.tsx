"use client";
import React from "react";
import type { Product } from "./ProductCardA";

export default function ProductCardB({ product }: { product: Product }){
  return (
    <div style={{ borderRadius: 18, overflow: "hidden", background: "linear-gradient(180deg,#ffffff,#fafafa)", boxShadow: "0 10px 30px rgba(0,0,0,0.06)" }}>
      <div style={{ position: "relative", paddingTop: "62%", background: "linear-gradient(135deg,#e0e7ff,#f5f3ff)" }}>
        <img src={product.thumbnail || product.images?.[0] || ""} alt={product.title} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", mixBlendMode: "multiply" }} />
      </div>
      <div style={{ padding: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h4 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>{product.title}</h4>
          <div style={{ fontWeight: 900 }}>${product.price.toFixed(2)}</div>
        </div>
        <p style={{ margin: "8px 0 0", fontSize: 13, color: "#6b7280", height: 36, overflow: "hidden" }}>{product.description}</p>
      </div>
    </div>
  );
}
