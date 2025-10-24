import type { Node } from "@schema/core";
import { templates as discoveredTemplates } from "@ui/blocks";

export const templates: Record<string, Node> = {
  HeroClassic: {
    id: "tmp_HeroClassic",
    type: "HeroClassic",
    props: { title: "Hello world", subtitle: "Your catchy subtitle" }
  },
  HeroSplit: {
    id: "tmp_HeroSplit",
    type: "HeroSplit",
    props: { title: "Grow faster", text: "Modern split hero", image: "https://picsum.photos/800/500" }
  },
   SimpleSection: {
    id: "tmp_SimpleSection",
    type: "SimpleSection",
    props: { heading: "Grow faster", subheading: "Modern split hero", image: "https://picsum.photos/800/500" }
  },
  CTASection: {
    id: "tmp_CTASection",
    type: "CTASection",
    props: {
      title: "Need help right now?",
      description: "Fast, friendly, and professional service. Call us or book online.",
      phoneNumber: "+1 (555) 000-0000",
      bookHref: "/contact",
      badges: ["24/7 Available", "Licensed & Insured", "Same Day Service"]
    }
  },

    NewCTA: {
    id: "tmp_NewCTA",
    type: "NewCTA",
    props: {
      title: "Call to Action",
      subtitle: "Fast friendly service",
      buttonLabel: "Book Now",
      buttonHref: "/book",
      bg: "https://picsum.photos/1200/500",
      accent: "#06b6d4"
    }
  },
  ProductGrid: {
    id: "tmp_ProductGrid",
    type: "ProductGrid",
    props: {
      dataUrl: "https://dummyjson.com/products",
      limit: 8,
      columns: 4,
      variant: "A",
      title: "Popular Products",
      subtitle: "Loaded from dummyjson.com"
    }
  }
  ,
  // merge discovered templates from UI package (auto-discovered via import.meta.glob)
  ...((discoveredTemplates || {}) as Record<string, Node>)
};

export function cloneTemplate(key: keyof typeof templates): Node {
  const base = templates[key];
  return JSON.parse(JSON.stringify({ ...base, id: `${base.type}_${Math.random().toString(36).slice(2, 8)}` }));
}
