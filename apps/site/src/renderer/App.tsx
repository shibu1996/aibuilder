import React from "react";
import { registry } from "@ui/blocks";
import type { PageDoc, Node } from "@schema/core";

function renderNode(node: Node): React.ReactNode {
  const Cmp = (registry as any)[node.type];
  if (!Cmp) return null;
  return <Cmp key={node.id} {...(node.props || {})} style={node.style}>
    {node.children?.map(renderNode)}
  </Cmp>;
}

const doc: PageDoc = {
  _version: 1,
  id: "sample",
  slug: "sample",
  title: "Sample",
  root: {
    id: "root",
    type: "Page",
    children: [
      { id: "hero1", type: "HeroClassic", props: { title: "Welcome to the store", subtitle: "All data below loads from dummyjson.com" } },
      { id: "cta1", type: "CTASection", props: { title: "Need help choosing?", description: "Call us now or book a consultation.", phoneNumber: "+1 (222) 333-4444", bookHref: "/contact" } },
      {
        id: "products1",
        type: "ProductGrid",
        props: { title: "Popular Products", subtitle: "Loaded from dummyjson.com", dataUrl: "https://dummyjson.com/products", limit: 8, columns: 4, variant: "B" }
      },
    ]
  }
};

export default function App(){
  return (
    <div>
      {doc.root.children?.map(renderNode)}
    </div>
  );
}
