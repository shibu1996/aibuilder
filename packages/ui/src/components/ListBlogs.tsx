"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

export const template = {
  title: "Latest Blogs",
  projectId: "68de3a020f0507810f6933b7",
  accent: "#e11d48",
  surface: "#f8fafc"
};

type BlogItem = {
  slug: string;
  url?: string;
  featured_image?: string;
  title?: string;
  quick_answer?: string;
  published_date?: string;
};

export default function ListBlogs({
  title = template.title,
  projectId = template.projectId,
  accent = template.accent,
  surface = template.surface,
  __studio,
  __nodeId
}: {
  title?: string;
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

  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    const formData = new FormData();
    formData.append("projectId", projectId || "");
    formData.append("limit", "12");
    axios.post("http://localhost:1111/admin/v1/related_blogs", formData)
      .then(res => {
        const raw = Array.isArray(res.data?.items) ? res.data.items : [];
        setBlogs(raw.map((item: any) => ({
          slug: String(item?.slug ?? "").trim(),
          url: `/blog/${item?.slug ?? ""}`,
          featured_image: item.coverImage?.url || "https://picsum.photos/seed/blog-fallback/640/400",
          title: item?.title || "",
          quick_answer: item?.quick_answer || "",
          published_date: item?.published_date || new Date().toISOString().split('T')[0]
        })));
      })
      .catch(() => setError("Failed to load blogs."))
      .finally(() => setLoading(false));
  }, [projectId]);

  return (
    <section className="py-8" style={{ backgroundColor: surface }}>
      
      
      <div className="container mx-auto px-4">
        <h2
          contentEditable={isSelected}
          suppressContentEditableWarning
          onBlur={e => save("title", e.currentTarget.innerText)}
          className="text-2xl font-bold mb-6"
          style={{ color: accent }}
        >
          {title}
        </h2>
        {loading && <p>Loading blogs...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {!loading && !error && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map(blog => (
              <div key={blog.slug} className="bg-white rounded-xl shadow p-4">
                <img
                  src={blog.featured_image}
                  alt={blog.title}
                  className="w-full h-40 object-cover rounded mb-3"
                  onError={e => { e.currentTarget.src = "https://picsum.photos/seed/blog-fallback/640/400"; }}
                />
                <h3 className="font-semibold text-lg mb-1">{blog.title}</h3>
                <p className="text-xs text-gray-500 mb-2">{blog.published_date}</p>
                <p className="text-sm text-gray-700 mb-2">{blog.quick_answer}</p>
                <a
                  href={blog.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-sm font-semibold"
                  style={{ color: accent }}
                >
                  Read More &rarr;
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}