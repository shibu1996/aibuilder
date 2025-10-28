import React from "react";
import { useStudio } from "./store";
import { useTheme, type ThemeName, type FontName } from "@ui/blocks";

export default function Inspector() {
  const { nodes, selectedId, updateSelectedProps, setTheme, theme, setFont, font } = useStudio();
  const { removeNode } = useStudio();
  const { setTheme: setGlobalTheme, setFont: setGlobalFont } = useTheme();
  const sel = nodes.find(n => n.id === selectedId);

  const handleThemeChange = (newTheme: ThemeName) => {
    setTheme(newTheme);
    setGlobalTheme(newTheme);
  };

  const handleFontChange = (newFont: FontName) => {
    setFont(newFont);
    setGlobalFont(newFont);
  };

  if (!sel) return (
    <div>
      <h3>Inspector</h3>
      <div style={{ color: "#64748b", marginBottom: 16 }}>Select a block to edit props.</div>

      <h4>Theme</h4>
      <select
        value={theme}
        onChange={(e) => handleThemeChange(e.target.value as ThemeName)}
        style={{ width: "100%", marginBottom: 8 }}
      >
        <option value="crimson-jet">Crimson Jet</option>
        <option value="indigo-sand">Indigo Sand</option>
        <option value="citrus-navy">Citrus Navy</option>
      </select>

      <h4>Font Family</h4>
      <select
        value={font}
        onChange={(e) => handleFontChange(e.target.value as FontName)}
        style={{ width: "100%", marginBottom: 8 }}
      >
        <option value="inter">Inter</option>
        <option value="roboto">Roboto</option>
        <option value="open-sans">Open Sans</option>
        <option value="poppins">Poppins</option>
        <option value="lato">Lato</option>
        <option value="montserrat">Montserrat</option>
      </select>
    </div>
  );

  const on = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    updateSelectedProps({ [key]: e.target.value });

  return (
    <div>
      <h3>Inspector</h3>
      <div style={{ color: "#475569", marginBottom: 8 }}>Type: {sel.type}</div>

      {sel.type === "HeroClassic" && (
        <>
          <label>Title</label>
          <input value={sel.props?.title ?? ""} onChange={on("title")} style={{ width: "100%", marginBottom: 8 }} />
          <label>Subtitle</label>
          <input value={sel.props?.subtitle ?? ""} onChange={on("subtitle")} style={{ width: "100%", marginBottom: 8 }} />
        </>
      )}



      {sel.type === "HeroSplit" && (
        <>
          <label>Title</label>
          <input value={sel.props?.title ?? ""} onChange={on("title")} style={{ width: "100%", marginBottom: 8 }} />
          <label>Text</label>
          <input value={sel.props?.text ?? ""} onChange={on("text")} style={{ width: "100%", marginBottom: 8 }} />
          <label>Image URL</label>
          <input value={sel.props?.image ?? ""} onChange={on("image")} style={{ width: "100%", marginBottom: 8 }} />
        </>
      )}

      {sel.type === "CTASection" && (
        <>
          <label>Title</label>
          <input value={sel.props?.title ?? ""} onChange={on("title")} style={{ width: "100%", marginBottom: 8 }} />
          <label>Description</label>
          <input value={sel.props?.description ?? ""} onChange={on("description")} style={{ width: "100%", marginBottom: 8 }} />
          <label>Phone Number</label>
          <input value={sel.props?.phoneNumber ?? ""} onChange={on("phoneNumber")} style={{ width: "100%", marginBottom: 8 }} />
          <label>Book Href</label>
          <input value={sel.props?.bookHref ?? ""} onChange={on("bookHref")} style={{ width: "100%", marginBottom: 8 }} />
          <label>Badges (comma separated)</label>
          <input
            value={(sel.props?.badges || []).join(", ")}
            onChange={(e) => updateSelectedProps({ badges: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })}
            style={{ width: "100%", marginBottom: 8 }}
          />
        </>
      )}

      {sel.type === "NewCTA" && (
        <>
          <label>Title</label>
          <input value={sel.props?.title ?? ""} onChange={(e) => updateSelectedProps({ title: e.target.value })} style={{ width: "100%", marginBottom: 8 }} />

          <label>Subtitle</label>
          <input value={sel.props?.subtitle ?? ""} onChange={(e) => updateSelectedProps({ subtitle: e.target.value })} style={{ width: "100%", marginBottom: 8 }} />

          <label>Button label</label>
          <input value={sel.props?.buttonLabel ?? ""} onChange={(e) => updateSelectedProps({ buttonLabel: e.target.value })} style={{ width: "100%", marginBottom: 8 }} />

          <label>Button href</label>
          <input value={sel.props?.buttonHref ?? ""} onChange={(e) => updateSelectedProps({ buttonHref: e.target.value })} style={{ width: "100%", marginBottom: 8 }} />

          <label>Background URL</label>
          <input value={sel.props?.bg ?? ""} onChange={(e) => updateSelectedProps({ bg: e.target.value })} style={{ width: "100%", marginBottom: 8 }} />

          <label>Accent color</label>
          <input value={sel.props?.accent ?? ""} onChange={(e) => updateSelectedProps({ accent: e.target.value })} style={{ width: "100%", marginBottom: 8 }} />
        </>
      )}

      {sel.type === "ProductGrid" && (
        <>
          <label>Title</label>
          <input value={sel.props?.title ?? ""} onChange={on("title")} style={{ width: "100%", marginBottom: 8 }} />
          <label>Subtitle</label>
          <input value={sel.props?.subtitle ?? ""} onChange={on("subtitle")} style={{ width: "100%", marginBottom: 8 }} />
          <label>Data URL</label>
          <input value={sel.props?.dataUrl ?? ""} onChange={on("dataUrl")} style={{ width: "100%", marginBottom: 8 }} />
          <label>Limit</label>
          <input type="number" value={sel.props?.limit ?? 8} onChange={(e) => updateSelectedProps({ limit: Number(e.target.value) })} style={{ width: "100%", marginBottom: 8 }} />
          <label>Columns (1-6)</label>
          <input type="number" value={sel.props?.columns ?? 4} onChange={(e) => updateSelectedProps({ columns: Number(e.target.value) })} style={{ width: "100%", marginBottom: 8 }} />
          <label>Variant</label>
          <select value={sel.props?.variant ?? "A"} onChange={(e) => updateSelectedProps({ variant: e.target.value })} style={{ width: "100%", marginBottom: 8 }}>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
          </select>
        </>
      )}
      <div style={{ marginTop: 12 }}>
        <button onClick={() => removeNode(sel.id)} style={{ background: "#ef4444", color: "#fff", border: "none", padding: "8px 12px", borderRadius: 8, cursor: "pointer" }}>Delete</button>
      </div>
    </div>
  );
}
