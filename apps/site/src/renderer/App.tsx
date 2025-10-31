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
        "id": "HeroWithBackground_deem0b",
        "type": "HeroWithBackground",
        "props": {
          "backgroundImage": "",
          "title": "Welcome to the Future Builder!",
          "description": "Describe your amazing product here."
        }
      },
      {
        "id": "HeroWithBackground_a489gf",
        "type": "HeroWithBackground",
        "props": {
          "backgroundImage": "",
          "title": "Welcome to the Future Builder!",
          "description": "Describe your amazing product here."
        },
        "elements": {
          "title": {
            "props": {
              "text": "how are you bro are you okay or not"
            },
            "style": {
              "color": "black",
              "fontSize": 24,
              "fontWeight": "bold",
              "padding": 55,
              "margin": 54,
              "gap": 54,
              "textAlign": ""
            }
          }
        }
      }
    ]
  }
}

export default function App(){
  return (
    <ThemeProvider initialTheme="crimson-jet" initialFont="inter">
      <div>
        {doc.root.children?.map(renderNode)}
      </div>
    </ThemeProvider>
  );
}
