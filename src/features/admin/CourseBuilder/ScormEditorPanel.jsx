import { Package } from "lucide-react";
import { inputStyle, labelStyle } from "./styles";

export const ScormEditorPanel = ({ lesson, mi, li, actions }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: "#00006e", display: "flex", alignItems: "center", gap: 8 }}><Package size={16} color="#5ba529" /> SCORM Package</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <div style={{ border: "2px dashed #c2cfe3", borderRadius: 12, padding: "28px 20px", textAlign: "center", cursor: "pointer", transition: "all .2s", background: "#fff" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#0955ff"; e.currentTarget.style.background = "#f0f4ff" }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#c2cfe3"; e.currentTarget.style.background = "#fff" }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: "#5ba52910", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 8px" }}>
              <Package size={20} color="#5ba529" />
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#00006e", marginBottom: 2 }}>Upload SCORM package</div>
            <div style={{ fontSize: 11, color: "#666666" }}>ZIP file up to 500MB</div>
          </div>
        </div>
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e9e9e9", padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <label style={labelStyle}>Launch URL</label>
            <input style={inputStyle} placeholder="e.g. scorm/package/index.html"
              onFocus={e => e.target.style.borderColor = "#0955ff"} onBlur={e => e.target.style.borderColor = "#e9e9e9"} />
          </div>
          <div style={{ padding: "10px 12px", borderRadius: 8, background: "#f4f4f4" }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: "#666", textTransform: "uppercase", letterSpacing: ".3px", marginBottom: 2 }}>SCORM Version</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#00006e" }}>SCORM 1.2 / 2004</div>
          </div>
          <div style={{ padding: "10px 12px", borderRadius: 8, background: "#f4f4f4" }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: "#666", textTransform: "uppercase", letterSpacing: ".3px", marginBottom: 2 }}>Status</div>
            <div style={{ fontSize: 12, fontWeight: 500, color: "#999" }}>No package uploaded</div>
          </div>
        </div>
      </div>
    </div>
  );
};
