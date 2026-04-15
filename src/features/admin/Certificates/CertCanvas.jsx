import { Crosshair } from "lucide-react";
import { DYNAMIC_FIELDS } from "../../../data/mockData";

export const CertCanvas = ({ fields, interactive }) => (
  <div style={{ position: "relative", width: "100%", aspectRatio: "1.414/1", background: "linear-gradient(135deg,#f8f9ff 0%,#fff 40%,#f0f4ff 100%)", borderRadius: 12, border: "2px dashed #d1d3dc", overflow: "hidden" }}>
    {/* Decorative border */}
    <div style={{ position: "absolute", inset: 12, border: "2px solid #e9e9e9", borderRadius: 8, pointerEvents: "none" }} />
    <div style={{ position: "absolute", inset: 16, border: "1px solid #f0f0f0", borderRadius: 6, pointerEvents: "none" }} />
    {/* Logo placeholder */}
    <div style={{ position: "absolute", top: "10%", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ width: 44, height: 44, borderRadius: 10, background: "#00006e", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 18, fontFamily: "'Century Gothic','CenturyGothic','AppleGothic',sans-serif" }}>R</div>
      <div style={{ fontSize: 8, color: "#999", textTransform: "uppercase", letterSpacing: 2, fontWeight: 600 }}>Certificate of Completion</div>
    </div>
    {/* Signature line */}
    <div style={{ position: "absolute", bottom: "12%", left: "50%", transform: "translateX(-50%)", display: "flex", gap: 60 }}>
      {["Authorized By", "Date Issued"].map(l => (
        <div key={l} style={{ textAlign: "center" }}>
          <div style={{ width: 100, borderBottom: "1px solid #ccc", marginBottom: 4, height: 20 }} />
          <div style={{ fontSize: 7, color: "#999", textTransform: "uppercase", letterSpacing: 1 }}>{l}</div>
        </div>
      ))}
    </div>
    {/* Dynamic fields */}
    {fields.map(f => {
      const sample = DYNAMIC_FIELDS.find(d => d.key === f.key)?.sample || f.label;
      return (
        <div key={f.id} style={{ position: "absolute", left: `${f.x}%`, top: `${f.y}%`, transform: "translateX(-50%)", fontSize: f.fontSize * 0.55, fontWeight: f.fontWeight, color: f.color, cursor: interactive ? "grab" : "default", textAlign: "center", padding: "2px 8px", borderRadius: 4, background: interactive ? "rgba(9,85,255,.06)" : "transparent", border: interactive ? "1px dashed rgba(9,85,255,.3)" : "none", whiteSpace: "nowrap", userSelect: "none", transition: "background .15s" }}
          title={interactive ? `Drag to reposition · ${f.label}` : f.label}
        >
          {sample}
          {interactive && <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", fontSize: 7, color: "#0955ff", fontWeight: 600, whiteSpace: "nowrap", background: "#fff", padding: "1px 4px", borderRadius: 3, border: "1px solid #0955ff30" }}>{f.label}</div>}
        </div>
      );
    })}
    {fields.length === 0 && (
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center", color: "#999" }}>
        <Crosshair size={24} style={{ marginBottom: 8, opacity: .4 }} />
        <div style={{ fontSize: 11 }}>Add dynamic fields from the panel</div>
        <div style={{ fontSize: 9, color: "#bbb", marginTop: 4 }}>Fields will be auto-populated when certificates are issued</div>
      </div>
    )}
  </div>
);
