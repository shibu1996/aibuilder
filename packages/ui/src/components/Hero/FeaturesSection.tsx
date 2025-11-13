import React, { useEffect, useState, useMemo } from "react";

export type FeaturesSectionProps = {
  title?: string;
  subtitle?: string;
  features?: Array<{
    title: string;
    description: string;
    icon?: string;
  }>;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  __studio?: any;
  __nodeId?: string;
};

const FEATURES_API = "http://localhost:1111/api/monorepo/features";

// Default props
export const defaultProps = {
  title: "Our Amazing Features",
  subtitle: "Discover what makes us special",
  features: [
    {
      title: "Feature 1",
      description: "Description for feature 1",
      icon: "✨"
    },
    {
      title: "Feature 2",
      description: "Description for feature 2",
      icon: "🚀"
    },
    {
      title: "Feature 3",
      description: "Description for feature 3",
      icon: "💡"
    }
  ]
};

// Expose template for auto-discovery
export const template = { ...defaultProps };

type ApiData = {
  title?: string;
  subtitle?: string;
  features?: Array<{
    title: string;
    description: string;
    icon?: string;
  }>;
};

export default function FeaturesSection(props: FeaturesSectionProps) {
  const { __studio, __nodeId } = props;
  const [api, setApi] = useState<ApiData | null>(null);

  // Fetch API data
  useEffect(() => {
    fetch(FEATURES_API)
      .then(r => (r.ok ? r.json() : null))
      .then((data: ApiData | null) => setApi(data))
      .catch(() => {});
  }, []);

  // Resolve content: defaults → props → API (API wins)
  const resolved = useMemo(() => ({
    ...defaultProps,
    ...props,
    title: api?.title || props.title || defaultProps.title,
    subtitle: api?.subtitle || props.subtitle || defaultProps.subtitle,
    features: api?.features || props.features || defaultProps.features,
  }), [api, props.title, props.subtitle, props.features]);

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
    color: "#0f172a", // Match HeroWithBackground title color
    textAlign: "center",
    marginBottom: "16px",
    ...getElStyle('title'),
    outline: isElSelected('title') ? '2px solid #22c55e' : undefined
  }), [__studio, __nodeId]);

  const subtitleStyle: React.CSSProperties = useMemo(() => ({
    fontSize: "1.125rem",
    color: "#334155", // Match HeroWithBackground description color
    textAlign: "center",
    marginBottom: "48px",
    ...getElStyle('subtitle'),
    outline: isElSelected('subtitle') ? '2px solid #22c55e' : undefined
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
      
      {resolved.subtitle && (
        <p
          data-el-id="subtitle"
          onClick={(e) => { e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'subtitle', 'text'); }}
          style={subtitleStyle}
        >
          {getElProps('subtitle').text ?? resolved.subtitle}
        </p>
      )}

      <div
        data-el-id="features"
        onClick={(e) => { e.stopPropagation(); __studio?.selectElement?.(__nodeId, 'features', 'div'); }}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "32px",
          marginTop: "32px",
          ...getElStyle('features'),
          outline: isElSelected('features') ? '2px solid #22c55e' : undefined
        }}
      >
        {resolved.features?.map((feature, index) => (
          <div
            key={index}
            data-el-id={`feature-${index}`}
            onClick={(e) => { e.stopPropagation(); __studio?.selectElement?.(__nodeId, `feature-${index}`, 'div'); }}
            style={{
              padding: "24px",
              backgroundColor: "#f8fafc",
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
              ...getElStyle(`feature-${index}`),
              outline: isElSelected(`feature-${index}`) ? '2px solid #22c55e' : undefined
            }}
          >
            {feature.icon && (
              <div
                style={{
                  fontSize: "2rem",
                  marginBottom: "12px",
                  textAlign: "center"
                }}
              >
                {feature.icon}
              </div>
            )}
            <h3
              style={{
                fontSize: "1.25rem",
                fontWeight: 600,
                color: "#0f172a", // Match default heading color
                marginBottom: "8px",
                textAlign: "center"
              }}
            >
              {feature.title}
            </h3>
            <p
              style={{
                fontSize: "0.875rem",
                color: "#334155", // Match default description color
                textAlign: "center",
                lineHeight: "1.6"
              }}
            >
              {feature.description}
            </p>
          </div>
        ))}
      </div>
      {props.children}
    </section>
  );
}

