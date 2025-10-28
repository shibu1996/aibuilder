// Export just what we need from registry.tsx
export { registry, templates } from "./registry";
export { default as ListBlogs } from "./components/ListBlogs";

// Export theme context and provider
export { ThemeProvider, useTheme, type ThemeName, type Theme } from "./themes/context";

// Import styles
import "./themes/styles.css";

// Theme definitions
export const themes: Record<string, any> = {
  "crimson-jet": {
    heading: "#F8FAFC",
    description: "#C7CDD6",
    surface: "#00a548ff",
    overlay: { color: "rgba(14, 16, 20, 0)", blend: "multiply" },
    primaryButton: { bg: "#E11D48", text: "#FFFFFF", hover: "#BE123C" },
    secondaryButton: { bg: "transparent", text: "#F8FAFC", border: "#F43F5E", hover: "rgba(244,63,94,0.10)" },
    accent: "#F59E0B",
    gradient: { from: "#0E1214", to: "#1F2937" },
    ring: "#F43F5E",
    shadow: "rgba(0,0,0,0.35)",
    badge: { text: "#F8FAFC", background: "rgba(225,29,72,0.15)" },
    trust: { text: "#C7CDD6", dot1: "#22C55E", dot2: "#3B82F6", dot3: "#F59E0B" }
  },
  "indigo-sand": {
    heading: "#F8FAFC",
    description: "#BCC6DD",
    surface: "#780687ff",
    overlay: { color: "rgba(12, 14, 28, 0)", blend: "multiply" },
    primaryButton: { bg: "#4F46E5", text: "#FFFFFF", hover: "#4338CA" },
    secondaryButton: { bg: "transparent", text: "#E5E7EB", border: "#818CF8", hover: "rgba(129,140,248,0.12)" },
    accent: "#EAB308",
    gradient: { from: "#0F1222", to: "#111827" },
    ring: "#818CF8",
    shadow: "rgba(0,0,0,0.34)",
    badge: { text: "#F8FAFC", background: "rgba(79,70,229,0.15)" },
    trust: { text: "#BCC6DD", dot1: "#22C55E", dot2: "#3B82F6", dot3: "#EAB308" }
  },
  "citrus-navy": {
    heading: "#FFFFFF",
    description: "#C9D3E6",
    surface: "#d64a0dff",
    overlay: { color: "rgba(8,12,28,0.62)", blend: "multiply" },
    primaryButton: { bg: "#F59E0B", text: "#1A1306", hover: "#D97706" },
    secondaryButton: { bg: "transparent", text: "#FFFFFF", border: "#FBBF24", hover: "rgba(251,191,36,0.16)" },
    accent: "#10B981",
    gradient: { from: "#0A1224", to: "#0C1A33" },
    ring: "#FBBF24",
    shadow: "rgba(0,0,0,0.43)",
    badge: { text: "#FFFFFF", background: "rgba(245,158,11,0.15)" },
    trust: { text: "#C9D3E6", dot1: "#22C55E", dot2: "#3B82F6", dot3: "#10B981" }
  }
  // ...add others same here
};

// Font family definitions
export const fonts: Record<string, string> = {
  "inter": "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  "roboto": "'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  "open-sans": "'Open Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  "poppins": "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  "lato": "'Lato', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  "montserrat": "'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
};

export type FontName = keyof typeof fonts;
