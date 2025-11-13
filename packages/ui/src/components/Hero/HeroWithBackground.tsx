import React, { useEffect, useState, useMemo } from "react";

export type HeroWithBackgroundProps = {
  backgroundImage?: string;
  title?: string;
  description?: string;
  style?: React.CSSProperties; // container style from builder
  children?: React.ReactNode;
  __studio?: any;
  __nodeId?: string;
};

const HERO_API = "http://localhost:1111/api/monorepo/hero";

// Simple defaults (single source of truth)
export const defaultProps = {
  backgroundImage: "",
  title: "Welcome to the Future Builder!",
  description: "Describe your amazing product here.",
};

// Expose defaults for the builder template auto-discovery
export const template = { ...defaultProps };

type ApiData = Partial<typeof defaultProps> & {
  styles?: {
    section?: React.CSSProperties;
    overlay?: React.CSSProperties;
    title?: React.CSSProperties;
    description?: React.CSSProperties;
  };
};

export default function HeroWithBackground(props: HeroWithBackgroundProps) {
  const { __studio, __nodeId } = props;
  const [api, setApi] = useState<ApiData | null>(null);

  // Fetch optional API data
  useEffect(() => {
    fetch(HERO_API)
      .then(r => (r.ok ? r.json() : null))
      .then((data: ApiData | null) => setApi(data))
      .catch(() => {});
  }, []);

  // Resolve content: defaults → incoming props → API (API wins) - but only for content, not styles
  const resolved = useMemo(() => ({
    ...defaultProps,
    ...props,
    // Only use API for content (title, description, backgroundImage), NOT styles
    title: api?.title || props.title || defaultProps.title,
    description: api?.description || props.description || defaultProps.description,
    backgroundImage: api?.backgroundImage || props.backgroundImage || defaultProps.backgroundImage,
  }), [api, props.title, props.description, props.backgroundImage]);

  const isElSelected = (elId: string) => __studio?.selectedEl && __studio.selectedEl.nodeId === __nodeId && __studio.selectedEl.elId === elId;
  const getElStyle = (elId: string) => (__studio?.getElementStyle ? __studio.getElementStyle(__nodeId, elId) : undefined) || {};
  const getElProps = (elId: string) => (__studio?.getElementProps ? __studio.getElementProps(__nodeId, elId) : undefined) || {};

  // Fixed styles - never change, never use API styles
  const sectionStyle: React.CSSProperties = useMemo(() => ({
    position: "relative",
    minHeight: 420,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: resolved.backgroundImage
      ? `url('${resolved.backgroundImage}') center/cover no-repeat`
      : "#e0e7ff",
    color: "#1e293b",
    textAlign: "center",
    padding: "72px 40px",
    overflow: "hidden",
    ...(props.style || {}),
    outline: isElSelected('section') ? '2px solid #22c55e' : undefined
  }), [resolved.backgroundImage, props.style, __studio?.selectedEl, __nodeId]);

  const overlayStyle: React.CSSProperties = useMemo(() => ({
    background: "rgba(255,255,255,0.9)",
    display: "inline-block",
    padding: 28,
    margin: "0 auto",
    borderRadius: "8px",
    maxWidth: 600,
    ...getElStyle('overlay'),
    outline: isElSelected('overlay') ? '2px solid #22c55e' : undefined
  }), [__studio, __nodeId]);

  const titleProps = getElProps('title');
  const titleStyle: React.CSSProperties = useMemo(() => ({
    fontSize: "2.5rem",
    fontWeight: 800,
    color: "#0f172a",
    marginBottom: 20,
    ...getElStyle('title'),
    outline: isElSelected('title') ? '2px solid #22c55e' : undefined
  }), [__studio, __nodeId]);

  const descriptionProps = getElProps('description');
  const descriptionStyle: React.CSSProperties = useMemo(() => ({
    fontSize: "1.125rem",
    color: "#334155",
    marginBottom: 28,
    ...getElStyle('description'),
    outline: isElSelected('description') ? '2px solid #22c55e' : undefined
  }), [__studio, __nodeId]);

  return (
    <section
      data-el-id="section"
      onClick={(e)=>{ e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'section', 'div'); }}
      style={sectionStyle}
    >
      <div
        data-el-id="overlay"
        onClick={(e)=>{ e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'overlay', 'div'); }}
        style={overlayStyle}
      >
        <h1
          data-el-id="title"
          onClick={(e)=>{ e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'title', 'heading'); }}
          style={titleStyle}
        >
          {titleProps.text ?? resolved.title}
        </h1>
        {resolved.description ? (
          <p
            data-el-id="description"
            onClick={(e)=>{ e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'description', 'text'); }}
            style={descriptionStyle}
          >
            {descriptionProps.text ?? resolved.description}
          </p>
        ) : null}
        {props.children}
      </div>
    </section>
  );
}
