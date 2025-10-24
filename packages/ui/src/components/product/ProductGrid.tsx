"use client";
import React, { useEffect, useState } from "react";
import CardA, { Product as ProductType } from "./ProductCardA";
import CardB from "./ProductCardB";
import CardC from "./ProductCardC";
import CardD from "./ProductCardD";
import CardE from "./ProductCardE";

export interface ProductGridProps {
  dataUrl?: string;
  limit?: number;
  columns?: number;
  variant?: "A" | "B" | "C" | "D" | "E";
  style?: React.CSSProperties;
  title?: string;
  subtitle?: string;
}

type ApiResponse = { products: ProductType[] };

const variantMap = { A: CardA, B: CardB, C: CardC, D: CardD, E: CardE };

export default function ProductGrid({
  dataUrl = "https://dummyjson.com/products",
  limit = 12,
  columns = 4,
  variant = "A",
  title = "Featured Products",
  subtitle = "Fresh from the catalog",
  style
}: ProductGridProps){
  const [items, setItems] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    async function run(){
      try{
        setLoading(true);
        const res = await fetch(dataUrl);
        if(!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        let products: ProductType[] = Array.isArray(json) ? json : (json as ApiResponse).products;
        products = (products || []).slice(0, limit);
        if(!ignore) setItems(products);
      }catch(e:any){
        if(!ignore) setError(e.message || "Failed to load products");
      }finally{
        if(!ignore) setLoading(false);
      }
    }
    run();
    return () => { ignore = true };
  }, [dataUrl, limit]);

  const Card = variantMap[variant];

  return (
    <section style={{ padding: "40px 0", ...style }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 16px" }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontSize: 28, fontWeight: 900 }}>{title}</h2>
          <p style={{ margin: "8px 0 0", color: "#6b7280" }}>{subtitle}</p>
        </div>

        {loading && <div>Loading products…</div>}
        {error && <div style={{ color: "crimson" }}>{error}</div>}

        {!loading && !error && (
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: `repeat(${Math.max(1, Math.min(6, columns))}, 1fr)` }}>
            {items.map(p => <Card key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </section>
  );
}
