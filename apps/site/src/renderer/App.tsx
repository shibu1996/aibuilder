import React from "react";
import { registry, ThemeProvider } from "@ui/blocks";
import type { PageDoc, Node } from "@schema/core";

function renderNode(node: Node): React.ReactNode {
  const Cmp = (registry as any)[node.type];
  if (!Cmp) return null;
  return <Cmp key={node.id} {...(node.props || {})} style={node.style}>
    {node.children?.map(renderNode)}
  </Cmp>;
}

const doc: PageDoc ={
  "_version": 1,
  "id": "draft",
  "slug": "draft",
  "title": "Draft",
  "root": {
    "id": "root",
    "type": "Page",
    "children": [
      {
        "id": "CTASection_5sdbkl",
        "type": "CTASection",
        "props": {
          "title": "Need help right now yeps ?",
          "description": "Fast, friendly, and professional service. Call uouss or book online.",
          "phoneNumber": "+1 (555) 000-0000",
          "bookHref": "/contact",
          "badges": [
            "24/7 Available",
            "Licensed & Insured",
            "Same Day Service"
          ]
        }
      },
      {
        "id": "SimpleSection_x3dkft",
        "type": "SimpleSection",
        "props": {
          "heading": "Welcome to besite",
          "subheading": "A concise description sgoes here",
          "bg": "https://picsum.photos/1200/400"
        }
      },
      {
        "id": "ProductGrid_iw5nw7",
        "type": "ProductGrid",
        "props": {
          "dataUrl": "https://dummyjson.com/products",
          "limit": 30,
          "columns": 21,
          "variant": "D",
          "title": "Popular Products",
          "subtitle": "Loaded from dummyjson.com"
        }
      }
    ]
  }
};

export default function App(){
  return (
    <ThemeProvider initialTheme="crimson-jet" initialFont="inter">
      <div>
        {doc.root.children?.map(renderNode)}
      </div>
    </ThemeProvider>
  );
}
