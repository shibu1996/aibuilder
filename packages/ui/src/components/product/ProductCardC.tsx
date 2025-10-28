"use client";
import React from "react";
import type { Product } from "./ProductCardA";

export default function ProductCardC({ product }: { product: Product }){
  return (
    <div className="product-card" style={{ border: "1px dashed #d1d5db", padding: 12 }}>
      <div style={{ display: "grid", gridTemplateColumns: "96px 1fr", gap: 12, alignItems: "center" }}>
        <div style={{ width: 96, height: 96, background: "#f3f4f6", borderRadius: 12, overflow: "hidden" }}>
          <img src={product.thumbnail || product.images?.[0] || ""} alt={product.title} />
        </div>
        <div>
          <div className="product-footer">
            <h4 className="product-title">{product.title}</h4>
            <div className="product-price">${product.price.toFixed(2)}</div>
          </div>
          <div className="product-description" style={{ marginTop: 6 }}>{product.brand || product.category}</div>
          <div className="product-rating" style={{ marginTop: 8, display: "inline-block" }}>⭐ {product.rating ?? "—"}</div>
        </div>
      </div>
    </div>
  );
}
