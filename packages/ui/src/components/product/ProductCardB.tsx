"use client";
import React from "react";
import type { Product } from "./ProductCardA";

export default function ProductCardB({ product }: { product: Product }){
  return (
    <div className="product-card" style={{ borderRadius: 18, background: "linear-gradient(180deg,#ffffff,#fafafa)" }}>
      <div className="product-image-container" style={{ background: "linear-gradient(135deg,#e0e7ff,#f5f3ff)" }}>
        <img src={product.thumbnail || product.images?.[0] || ""} alt={product.title} style={{ mixBlendMode: "multiply" }} />
      </div>
      <div className="product-content" style={{ padding: 18 }}>
        <div className="product-footer">
          <h4 className="product-title">{product.title}</h4>
          <div className="product-price">${product.price.toFixed(2)}</div>
        </div>
        <p className="product-description" style={{ margin: "8px 0 0", height: 36, overflow: "hidden" }}>{product.description}</p>
      </div>
    </div>
  );
}
