"use client";
import React from "react";
import type { Product } from "./ProductCardA";

export default function ProductCardD({ product }: { product: Product }){
  return (
    <div className="product-card" style={{ background: "#0f172a", color: "#e5e7eb" }}>
      <div className="product-image-container" style={{ paddingTop: "55%", background: "linear-gradient(135deg,#1e293b,#334155)" }}>
        <img src={product.thumbnail || product.images?.[0] || ""} alt={product.title} style={{ opacity: 0.9 }} />
      </div>
      <div className="product-content">
        <h4 className="product-title">{product.title}</h4>
        <div className="product-description" style={{ opacity: 0.8 }}>{product.description?.slice(0, 80)}</div>
        <div className="product-footer">
          <div className="product-price">${product.price.toFixed(2)}</div>
          <div className="product-rating">⭐ {product.rating ?? "—"}</div>
        </div>
      </div>
    </div>
  );
}
