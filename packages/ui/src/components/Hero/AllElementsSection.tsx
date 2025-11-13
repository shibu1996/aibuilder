import React, { useEffect, useState, useMemo } from "react";

export type AllElementsSectionProps = {
  title?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  __studio?: any;
  __nodeId?: string;
};

const ALL_ELEMENTS_API = "http://localhost:1111/api/monorepo/all-elements";

// Default props
export const defaultProps = {
  title: "All Elements Showcase",
};

// Expose template for auto-discovery
export const template = { ...defaultProps };

type ApiData = {
  title?: string;
};

export default function AllElementsSection(props: AllElementsSectionProps) {
  const { __studio, __nodeId } = props;
  const [api, setApi] = useState<ApiData | null>(null);

  // Fetch API data
  useEffect(() => {
    fetch(ALL_ELEMENTS_API)
      .then(r => (r.ok ? r.json() : null))
      .then((data: ApiData | null) => setApi(data))
      .catch(() => {});
  }, []);

  // Resolve content
  const resolved = useMemo(() => ({
    ...defaultProps,
    ...props,
    title: api?.title || props.title || defaultProps.title,
  }), [api, props.title]);

  const isElSelected = (elId: string) => __studio?.selectedEl && __studio.selectedEl.nodeId === __nodeId && __studio.selectedEl.elId === elId;
  const getElStyle = (elId: string) => (__studio?.getElementStyle ? __studio.getElementStyle(__nodeId, elId) : undefined) || {};
  const getElProps = (elId: string) => (__studio?.getElementProps ? __studio.getElementProps(__nodeId, elId) : undefined) || {};

  const sectionStyle: React.CSSProperties = useMemo(() => ({
    padding: "80px 40px",
    backgroundColor: "#ffffff",
    maxWidth: "1200px",
    margin: "0 auto",
    ...(props.style || {}),
    outline: isElSelected('section') ? '2px solid #22c55e' : undefined
  }), [props.style, __studio?.selectedEl, __nodeId]);

  const titleStyle: React.CSSProperties = useMemo(() => ({
    fontSize: "2.5rem",
    fontWeight: 700,
    color: "#0f172a",
    textAlign: "center",
    marginBottom: "48px",
    ...getElStyle('title'),
    outline: isElSelected('title') ? '2px solid #22c55e' : undefined
  }), [__studio, __nodeId]);

  return (
    <section
      data-el-id="section"
      onClick={(e) => { e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'section', 'div'); }}
      style={sectionStyle}
    >
      <h2
        data-el-id="title"
        onClick={(e) => { e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'title', 'heading'); }}
        style={titleStyle}
      >
        {getElProps('title').text ?? resolved.title}
      </h2>

      {/* All Elements Grid */}
      <div
        data-el-id="elements-grid"
        onClick={(e) => { e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'elements-grid', 'div'); }}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "32px",
          marginTop: "48px",
          ...getElStyle('elements-grid'),
          outline: isElSelected('elements-grid') ? '2px solid #22c55e' : undefined
        }}
      >
        {/* Heading Element */}
        <div
          data-el-id="heading-demo"
          onClick={(e) => { e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'heading-demo', 'div'); }}
          style={{
            padding: "24px",
            backgroundColor: "#f8fafc",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            ...getElStyle('heading-demo'),
            outline: isElSelected('heading-demo') ? '2px solid #22c55e' : undefined
          }}
        >
          <h3 style={{ fontSize: "1.25rem", fontWeight: 600, color: "#0f172a", marginBottom: "12px" }}>
            Heading Element
          </h3>
          <p style={{ fontSize: "0.875rem", color: "#64748b" }}>
            This is a heading element demo
          </p>
        </div>

        {/* Text Element */}
        <div
          data-el-id="text-demo"
          onClick={(e) => { e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'text-demo', 'div'); }}
          style={{
            padding: "24px",
            backgroundColor: "#f8fafc",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            ...getElStyle('text-demo'),
            outline: isElSelected('text-demo') ? '2px solid #22c55e' : undefined
          }}
        >
          <h3 style={{ fontSize: "1.25rem", fontWeight: 600, color: "#0f172a", marginBottom: "12px" }}>
            Text Element
          </h3>
          <p style={{ fontSize: "0.875rem", color: "#64748b" }}>
            This is a text element demo
          </p>
        </div>

        {/* Description Element */}
        <div
          data-el-id="description-demo"
          onClick={(e) => { e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'description-demo', 'div'); }}
          style={{
            padding: "24px",
            backgroundColor: "#f8fafc",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            ...getElStyle('description-demo'),
            outline: isElSelected('description-demo') ? '2px solid #22c55e' : undefined
          }}
        >
          <h3 style={{ fontSize: "1.25rem", fontWeight: 600, color: "#0f172a", marginBottom: "12px" }}>
            Description Element
          </h3>
          <p style={{ fontSize: "0.875rem", color: "#64748b" }}>
            This is a description element demo with HTML support
          </p>
        </div>

        {/* Button Element */}
        <div
          data-el-id="button-demo"
          onClick={(e) => { e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'button-demo', 'div'); }}
          style={{
            padding: "24px",
            backgroundColor: "#f8fafc",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            ...getElStyle('button-demo'),
            outline: isElSelected('button-demo') ? '2px solid #22c55e' : undefined
          }}
        >
          <h3 style={{ fontSize: "1.25rem", fontWeight: 600, color: "#0f172a", marginBottom: "12px" }}>
            Button Element
          </h3>
          <p style={{ fontSize: "0.875rem", color: "#64748b", marginBottom: "12px" }}>
            This is a button element demo
          </p>
          <button
            style={{
              padding: "8px 16px",
              backgroundColor: "#3b82f6",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "0.875rem",
            }}
          >
            Click Me
          </button>
        </div>

        {/* Image Element */}
        <div
          data-el-id="image-demo"
          onClick={(e) => { e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'image-demo', 'div'); }}
          style={{
            padding: "24px",
            backgroundColor: "#f8fafc",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            ...getElStyle('image-demo'),
            outline: isElSelected('image-demo') ? '2px solid #22c55e' : undefined
          }}
        >
          <h3 style={{ fontSize: "1.25rem", fontWeight: 600, color: "#0f172a", marginBottom: "12px" }}>
            Image Element
          </h3>
          <p style={{ fontSize: "0.875rem", color: "#64748b" }}>
            This is an image element demo
          </p>
        </div>

        {/* Video Element */}
        <div
          data-el-id="video-demo"
          onClick={(e) => { e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'video-demo', 'div'); }}
          style={{
            padding: "24px",
            backgroundColor: "#f8fafc",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            ...getElStyle('video-demo'),
            outline: isElSelected('video-demo') ? '2px solid #22c55e' : undefined
          }}
        >
          <h3 style={{ fontSize: "1.25rem", fontWeight: 600, color: "#0f172a", marginBottom: "12px" }}>
            Video Element
          </h3>
          <p style={{ fontSize: "0.875rem", color: "#64748b" }}>
            This is a video element demo
          </p>
        </div>

        {/* Icon Element */}
        <div
          data-el-id="icon-demo"
          onClick={(e) => { e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'icon-demo', 'div'); }}
          style={{
            padding: "24px",
            backgroundColor: "#f8fafc",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            ...getElStyle('icon-demo'),
            outline: isElSelected('icon-demo') ? '2px solid #22c55e' : undefined
          }}
        >
          <h3 style={{ fontSize: "1.25rem", fontWeight: 600, color: "#0f172a", marginBottom: "12px" }}>
            Icon Element
          </h3>
          <p style={{ fontSize: "0.875rem", color: "#64748b" }}>
            This is an icon element demo
          </p>
        </div>

        {/* HTML Element */}
        <div
          data-el-id="html-demo"
          onClick={(e) => { e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'html-demo', 'div'); }}
          style={{
            padding: "24px",
            backgroundColor: "#f8fafc",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            ...getElStyle('html-demo'),
            outline: isElSelected('html-demo') ? '2px solid #22c55e' : undefined
          }}
        >
          <h3 style={{ fontSize: "1.25rem", fontWeight: 600, color: "#0f172a", marginBottom: "12px" }}>
            HTML Element
          </h3>
          <p style={{ fontSize: "0.875rem", color: "#64748b" }}>
            This is an HTML element demo
          </p>
        </div>
      </div>
      {props.children}
    </section>
  );
}


