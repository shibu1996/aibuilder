"use client";
import React from "react";
export default function HeroClassic(props:{title?:string; subtitle?:string; __studio?: any; __nodeId?: string}){
  const { title="Classic Hero", subtitle="Your catchy line here", __studio, __nodeId } = props as any;
  const isSelected = __studio?.selectedId === __nodeId;
  const save = (key: string, value: string) => { if(__studio?.updateNodeProps && __nodeId) __studio.updateNodeProps(__nodeId, { [key]: value }); };
  return (
    <section className="hero-section">
      <div style={{maxWidth:1120, margin:"0 auto", padding:"0 16px", textAlign:"center"}}>
        <h1 className="hero-title" contentEditable={isSelected} suppressContentEditableWarning onBlur={(e)=>save('title', (e.currentTarget as HTMLElement).innerText)}>{title}</h1>
        <p className="hero-subtitle" contentEditable={isSelected} suppressContentEditableWarning onBlur={(e)=>save('subtitle', (e.currentTarget as HTMLElement).innerText)}>{subtitle}</p>
      </div>
    </section>
  );
}
