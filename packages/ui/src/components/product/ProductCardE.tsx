"use client";
import React from "react";
import type { Product } from "./ProductCardA";

export default function ProductCardE({ product }: { product: Product }){
  return (
    <div className="product-card" style={{ borderRadius: 20 }}>
      <div style={{ position: "relative" }}>
        <img src={product.thumbnail || product.images?.[0] || ""} alt={product.title} style={{ width: "100%", height: 220, objectFit: "cover" }} />
        <div className="product-rating" style={{ position: "absolute", top: 12, left: 12 }}>{product.brand || product.category}</div>
      </div>
      <div className="product-content">
        <h4 className="product-title">{product.title}</h4>
        <div className="product-footer">
          <div className="product-price">${product.price.toFixed(2)}</div>
          <button className="bg-secondary" style={{ padding: "10px 14px", borderRadius: 12, cursor: "pointer", fontWeight: 700 }}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
