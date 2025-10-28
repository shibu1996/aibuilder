import React from "react";
import { DndContext } from "@dnd-kit/core";
import { useStudio } from "./store";
import Palette from "./Palette";
import Canvas from "./Canvas";
import Inspector from "./Inspector";
import { cloneTemplate } from "./templates";
import { ThemeProvider } from "@ui/blocks";

export default function App(){
  const { addNode, nodes, theme, font } = useStudio();
  return (
    <div style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      <ThemeProvider initialTheme={theme} initialFont={font}>
        <DndContext
          onDragEnd={(e) => {
            const type = e.active?.data?.current?.type as any;
            if (type && e.over?.id === "canvas") addNode(cloneTemplate(type));
          }}
        >
          <div style={{ maxWidth: 1280, margin: "16px auto", display: "grid", gridTemplateColumns: "280px 1fr 320px", gap: 12 }}>
            <div style={{ padding: 12, border: "1px solid #e5e7eb", borderRadius: 8, background:"#f8fafc" }}><Palette /></div>
            <div style={{ padding: 12, border: "1px solid #e5e7eb", borderRadius: 8, background:"#fff" }}><Canvas /></div>
            <div style={{ padding: 12, border: "1px solid #e5e7eb", borderRadius: 8, background:"#f8fafc" }}>
              <Inspector />
              <h3 style={{ marginTop: 16 }}>JSON</h3>
              <textarea readOnly value={JSON.stringify({ _version: 1, id: "draft", slug: "draft", title: "Draft", root: { id: "root", type: "Page", children: nodes } }, null, 2)} style={{ width: "100%", height: 240 }} />
            </div>
          </div>
        </DndContext>
      </ThemeProvider>
    </div>
  );
}
