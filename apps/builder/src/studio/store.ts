import { create } from "zustand";
import type { Node } from "@schema/core";

type S = {
  nodes: Node[];
  selectedId?: string;
  addNode: (n: Node) => void;
  select: (id?: string) => void;
  updateSelectedProps: (patch: Record<string, any>) => void;
  updateNodeProps: (id: string, patch: Record<string, any>) => void;
  removeNode: (id: string) => void;
};

export const useStudio = create<S>((set,get)=>({
  nodes: [],
  selectedId: undefined,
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
  removeNode: (id) => set(s=>({ nodes: s.nodes.filter(n => n.id !== id), selectedId: s.selectedId === id ? undefined : s.selectedId }))
}));
