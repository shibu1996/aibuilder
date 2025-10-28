import type React from "react";

// Types
type ComponentTemplate = {
    id: string;
    type: string;
    props: Record<string, any>;
};

// Discover modules
const modules = (import.meta as any).glob('./components/**/*.tsx', { eager: true }) as Record<string, any>;

// Create registry and templates
export const registry: Record<string, React.ComponentType<any>> = {};
export const templates: Record<string, ComponentTemplate> = {};

// Process modules
for (const path in modules) {
    const mod = modules[path];
    const file = path.split('/').pop();
    if (!file) continue;
    const name = file.replace(/\.tsx?$/, '');
    
    // Register component
    if (mod.default) {
        registry[name] = mod.default;
    }
    
    // Register template if exists
    if (mod.template) {
        templates[name] = { id: `tmp_${name}`, type: name, props: mod.template };
    }
}

// Re-export individual components for convenience
export { default as NewCTA } from "./components/NewCTA";
export { default as NewBlogs } from "./components/NewBlogs";
export { default as SimpleSection } from "./components/SimpleSection";
export { default as HeroClassic } from "./components/HeroClassic";
export { default as HeroSplit } from "./components/HeroSplit";
export { default as CTASection } from "./components/CTASection";
export { default as ProductGrid } from "./components/product/ProductGrid";
export { default as Calendar } from "./components/Calendar";
