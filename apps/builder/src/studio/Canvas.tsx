import React from "react";
import { useDroppable } from "@dnd-kit/core";
import { useStudio } from "./store";
import { registry } from "@ui/blocks";
import { ThemeProvider } from "@ui/blocks";
import type { Node } from "@schema/core";

export default function Canvas(){
  const { nodes, select, selectedId, updateNodeProps, theme, font } = useStudio();
  const { setNodeRef } = useDroppable({ id: "canvas" });

  return (
    <div ref={setNodeRef} style={{ minHeight: 480, border: "2px dashed #cbd5e1", borderRadius: 12, padding: 16 }} onClick={()=>select(undefined)}>
      <ThemeProvider initialTheme={theme} initialFont={font}>
        <div style={{ fontFamily: 'var(--font-family)' }}>
          {nodes.length === 0 && <div style={{ color:"#94a3b8" }}>Drop templates here…</div>}
          {nodes.map((n: Node) => {
            const Cmp = (registry as any)[n.type];
            return (
              <div key={n.id} onClick={(e)=>{ e.stopPropagation(); select(n.id);}} style={{ outline: n.id === selectedId ? "2px solid #6C5CE7" : "none", marginBottom: 12 }}>
                {Cmp ? <Cmp {...(n.props||{})} style={n.style} __studio={{ selectedId, updateNodeProps, select }} __nodeId={n.id} /> : <div>Unknown: {n.type}</div>}
              </div>
            );
          })}
        </div>
      </ThemeProvider>
    </div>
  );
}
