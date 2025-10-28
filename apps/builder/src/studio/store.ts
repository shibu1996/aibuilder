import { create } from "zustand";
import type { Node } from "@schema/core";
import type { ThemeName, FontName } from "@ui/blocks";

type S = {
  nodes: Node[];
  selectedId?: string;
  theme: ThemeName;
  font: FontName;
  addNode: (n: Node) => void;
  select: (id?: string) => void;
  updateSelectedProps: (patch: Record<string, any>) => void;
  updateNodeProps: (id: string, patch: Record<string, any>) => void;
  removeNode: (id: string) => void;
  setTheme: (theme: ThemeName) => void;
  setFont: (font: FontName) => void;
};

export const useStudio = create<S>((set,get)=>({
  nodes: [],
  selectedId: undefined,
  theme: 'crimson-jet',
  font: 'inter',
  addNode: (n) => set(s=>({ nodes: [...s.nodes, n] })),
  select: (id) => set({ selectedId: id }),
  updateSelectedProps: (patch) => set(s=>{
    const id = s.selectedId;
    if(!id) return s;
    const nodes = s.nodes.map(n => n.id === id ? ({ ...n, props: { ...(n.props||{}), ...patch }}) : n);
    return { nodes };
  })
  ,
  updateNodeProps: (id: string, patch: Record<string, any>) => set(s=>({ nodes: s.nodes.map(n => n.id === id ? ({ ...n, props: { ...(n.props||{}), ...patch }}) : n) })),
  removeNode: (id) => set(s=>({ nodes: s.nodes.filter(n => n.id !== id), selectedId: s.selectedId === id ? undefined : s.selectedId })),
  setTheme: (theme) => set({ theme }),
  setFont: (font) => set({ font })
}));
