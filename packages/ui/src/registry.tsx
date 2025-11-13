import type React from "react";
import HeroWithBackground from "./components/Hero/HeroWithBackground";
import AllElementsSection from "./components/Hero/AllElementsSection";
import FeaturesSection from "./components/Hero/FeaturesSection";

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
// Ensure manual mapping for HeroWithBackground
registry["HeroWithBackground"] = HeroWithBackground;
registry["AllElementsSection"] = AllElementsSection;
registry["FeaturesSection"] = FeaturesSection;

// Re-export individual components for convenience
