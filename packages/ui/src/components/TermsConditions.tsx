"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

export const template = {
  title: "Terms & Conditions",
  subtitle: "Please read our terms and conditions carefully",
  projectId: "68de3a020f0507810f6933b7",
  accent: "#e11d48",
  surface: "#f8fafc"
};

export default function TermsConditions({
  title = template.title,
  subtitle = template.subtitle,
  projectId = template.projectId,
  accent = template.accent,
  surface = template.surface,
  __studio,
  __nodeId
}: {
  title?: string;
  subtitle?: string;
  projectId?: string;
  accent?: string;
  surface?: string;
  __studio?: any;
  __nodeId?: string;
}) {
  const isSelected = __studio?.selectedId === __nodeId;
  const save = (k: string, v: string) => {
    if (__studio?.updateNodeProps && __nodeId) __studio.updateNodeProps(__nodeId, { [k]: v });
  };

  const [terms, setTerms] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    axios.post("http://localhost:1111/webapp/v1/fetchTnC_Au_Pp", { projectId })
      .then(res => {
        if (res.data && res.data.termsAndConditions) {
          // Extract only the body content from the HTML
          const parser = new DOMParser();
          const doc = parser.parseFromString(res.data.termsAndConditions, "text/html");
          setTerms(doc.body.innerHTML);
        } else {
          setTerms("<p>No terms and conditions available.</p>");
        }
      })
      .catch(() => {
        setError("Failed to load terms and conditions.");
        setTerms("");
      })
      .finally(() => setLoading(false));
  }, [projectId]);

  return (
    <section className="py-8 relative" style={{ backgroundColor: surface }}>
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2
            contentEditable={isSelected}
            suppressContentEditableWarning
            onBlur={(e) => save("title", e.currentTarget.innerText)}
            className="text-3xl font-bold mb-4"
            style={{ color: accent }}
          >
            {title}
          </h2>
          <p
            contentEditable={isSelected}
            suppressContentEditableWarning
            onBlur={(e) => save("subtitle", e.currentTarget.innerText)}
            className="text-gray-600"
          >
            {subtitle}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6">
          {loading && <p>Loading terms and conditions...</p>}
          {error && <p className="text-red-500">{error}</p>}
          {!loading && !error && (
            <div
              className="prose max-w-none"
              dangerouslySetInnerHTML={{ __html: terms }}
            />
          )}
        </div>
      </div>
    </section>
  );
}