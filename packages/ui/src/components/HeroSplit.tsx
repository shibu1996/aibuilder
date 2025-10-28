"use client";
import React from "react";
export default function HeroSplit({title="Split Hero", text="Explain benefits", image="https://picsum.photos/800/500", __studio, __nodeId}:{
  title?:string; text?:string; image?:string; __studio?: any; __nodeId?: string
}){
  const isSelected = __studio?.selectedId === __nodeId;
  const save = (key: string, value: string) => {
    if(__studio?.updateNodeProps && __nodeId) __studio.updateNodeProps(__nodeId, { [key]: value });
  };

  return (
    <section className="hero-section">
      <div style={{maxWidth:1120, margin:"0 auto", padding:"0 16px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:24}}>
        <div>
          <h2
            className="hero-title"
            contentEditable={isSelected}
            suppressContentEditableWarning
            onBlur={(e)=> save('title', (e.currentTarget as HTMLElement).innerText)}
          >{title}</h2>
          <p
            className="hero-subtitle"
            contentEditable={isSelected}
            suppressContentEditableWarning
            onBlur={(e)=> save('text', (e.currentTarget as HTMLElement).innerText)}
          >{text}</p>
        </div>
        <img src={image} alt="hero" style={{width:"100%", height:360, objectFit:"cover", borderRadius:16}}/>
      </div>
    </section>
  );
}
