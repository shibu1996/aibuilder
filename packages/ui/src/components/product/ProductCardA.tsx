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
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.thumbnail || product.images?.[0] || ""} alt={product.title} />
      </div>
      <div className="product-content">
        <h4 className="product-title">{product.title}</h4>
        <div className="product-description">{product.brand || product.category}</div>
        <div className="product-footer">
          <div className="product-price">${product.price.toFixed(2)}</div>
          <div className="product-rating">⭐ {product.rating ?? "—"}</div>
        </div>
      </div>
    </div>
  );
}
