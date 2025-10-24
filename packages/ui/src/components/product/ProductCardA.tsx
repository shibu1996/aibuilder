"use client";
import React from "react";

export interface Product {
  id: number;
  title: string;
  description?: string;
  price: number;
  rating?: number;
  thumbnail?: string;
  images?: string[];
  brand?: string;
  category?: string;
}

export default function ProductCardA({ product }: { product: Product }){
  return (
    <div style={{ border: "1px solid #e5e7eb", borderRadius: 16, overflow: "hidden", background: "#fff" }}>
      <div style={{ position: "relative", paddingTop: "62%", background: "#f3f4f6" }}>
        <img src={product.thumbnail || product.images?.[0] || ""} alt={product.title} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ padding: 16 }}>
        <h4 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>{product.title}</h4>
        <div style={{ marginTop: 6, fontSize: 14, color: "#6b7280" }}>{product.brand || product.category}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
          <div style={{ fontWeight: 900, fontSize: 18 }}>${product.price.toFixed(2)}</div>
          <div style={{ fontSize: 12, background: "#f3f4f6", padding: "4px 8px", borderRadius: 999 }}>⭐ {product.rating ?? "—"}</div>
        </div>
      </div>
    </div>
  );
}
