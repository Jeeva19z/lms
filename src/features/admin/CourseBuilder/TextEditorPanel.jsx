import { FileText, X } from "lucide-react";
import { inputStyle, labelStyle } from "./styles";

export const TextEditorPanel = ({ lesson, mi, li, actions }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: "#00006e", display: "flex", alignItems: "center", gap: 8 }}><FileText size={16} color="#0955ff" /> Text Content</div>

      <div style={{ border: "1px solid #e9e9e9", borderRadius: 12, overflow: "hidden", background: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", padding: "8px 12px", background: "#fafbfc", borderBottom: "1px solid #e9e9e9", gap: 2, flexWrap: "wrap" }}>
          <select style={{ padding: "4px 8px", borderRadius: 5, border: "1px solid #e9e9e9", fontSize: 11, fontFamily: "'Inter',sans-serif", color: "#333", background: "#fff", cursor: "pointer", marginRight: 6 }}>
            <option>Inter</option><option>Georgia</option><option>Helvetica</option><option>Times New Roman</option><option>Courier New</option>
          </select>
          <select style={{ padding: "4px 6px", borderRadius: 5, border: "1px solid #e9e9e9", fontSize: 11, fontFamily: "'Inter',sans-serif", color: "#333", background: "#fff", cursor: "pointer", width: 52, marginRight: 8 }}>
            <option>12</option><option>14</option><option>16</option><option>18</option><option>20</option><option>24</option><option>28</option><option>32</option>
          </select>
          <div style={{ width: 1, height: 18, background: "#e9e9e9", margin: "0 4px" }} />
          {[
            { icon: "B", style: { fontWeight: 800 } }, { icon: "I", style: { fontStyle: "italic" } }, { icon: "U", style: { textDecoration: "underline" } }, { icon: "S", style: { textDecoration: "line-through" } }
          ].map((btn, i) => (
            <button key={i} style={{ width: 28, height: 28, borderRadius: 5, border: "1px solid transparent", background: "transparent", fontSize: 12, cursor: "pointer", color: "#444", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Inter',sans-serif", transition: "all .15s", ...btn.style }}
              onMouseEnter={e => { e.currentTarget.style.background = "#f0f0f0"; e.currentTarget.style.borderColor = "#e0e0e0" }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "transparent" }}>{btn.icon}</button>
          ))}
          <div style={{ width: 1, height: 18, background: "#e9e9e9", margin: "0 4px" }} />
          {["H1", "H2", "H3"].map(h => (
            <button key={h} style={{ padding: "3px 7px", borderRadius: 5, border: "1px solid transparent", background: "transparent", fontSize: 10, cursor: "pointer", color: "#444", fontWeight: 700, fontFamily: "'Inter',sans-serif", transition: "all .15s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#f0f0f0"; e.currentTarget.style.borderColor = "#e0e0e0" }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "transparent" }}>{h}</button>
          ))}
          <div style={{ width: 1, height: 18, background: "#e9e9e9", margin: "0 4px" }} />
          {["≡", "•", "1.", "🔗", "🖼", "—"].map((ic, i) => (
            <button key={i} style={{ width: 28, height: 28, borderRadius: 5, border: "1px solid transparent", background: "transparent", fontSize: 11, cursor: "pointer", color: "#666", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .15s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#f0f0f0"; e.currentTarget.style.borderColor = "#e0e0e0" }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "transparent" }}>{ic}</button>
          ))}
          <div style={{ flex: 1 }} />
          <div style={{ display: "flex", gap: 3, alignItems: "center", marginRight: 4 }}>
            <span style={{ fontSize: 10, color: "#999" }}>A</span>
            {["#00006e", "#0955ff", "#e05252", "#5ba529", "#666666"].map(c => (
              <div key={c} style={{ width: 14, height: 14, borderRadius: 3, background: c, cursor: "pointer", border: "1px solid rgba(0,0,0,.1)" }} />
            ))}
          </div>
        </div>
        <textarea style={{ width: "100%", padding: "18px 20px", fontSize: 14, lineHeight: 1.8, fontFamily: "'Inter',sans-serif", color: "#1a1a2e", outline: "none", border: "none", height: 220, resize: "vertical", background: "#fff" }}
          placeholder="Start writing your lesson content...&#10;&#10;Use the toolbar above to format text, add headings, insert images, and create links." value={lesson.textContent || ""}
          onChange={e => actions.updateLessonContent(mi, li, "textContent", e.target.value)} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e9e9e9", padding: 16 }}>
          <label style={labelStyle}>Estimated Reading Time</label>
          <input style={inputStyle} placeholder="e.g. 5 minutes" value={lesson.readingTime || ""}
            onChange={e => actions.updateLessonContent(mi, li, "readingTime", e.target.value)}
            onFocus={e => e.target.style.borderColor = "#0955ff"} onBlur={e => e.target.style.borderColor = "#e9e9e9"} />
        </div>
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e9e9e9", padding: 16 }}>
          <div style={{ ...labelStyle, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>Resources</span>
            <button onClick={() => actions.addResource(mi, li)} style={{ background: "none", border: "none", cursor: "pointer", color: "#0955ff", fontSize: 10, fontWeight: 600, padding: 0, fontFamily: "'Inter',sans-serif", textTransform: "none", letterSpacing: "normal" }}>+ Add</button>
          </div>
          {(lesson.resources || []).length === 0 && <div style={{ fontSize: 11, color: "#999", padding: "6px 0" }}>No resources yet</div>}
          {(lesson.resources || []).map((res, ri) => (
            <div key={ri} style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 6 }}>
              <FileText size={12} color="#0955ff" />
              <input style={{ ...inputStyle, flex: 1, padding: "4px 8px", fontSize: 11, border: "none", borderBottom: "1px solid #f4f4f4", borderRadius: 0, background: "transparent" }} placeholder="File name" value={res.name}
                onChange={e => actions.updateResource(mi, li, ri, "name", e.target.value)} />
              <button onClick={() => actions.removeResource(mi, li, ri)} style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}><X size={11} color="#999" /></button>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e9e9e9", padding: 16 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#00006e", marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>Key Takeaways</span>
          <button onClick={() => actions.addTakeaway(mi, li)} style={{ background: "none", border: "none", cursor: "pointer", color: "#0955ff", fontSize: 11, fontWeight: 600, padding: 0, fontFamily: "'Inter',sans-serif" }}>+ Add point</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {(lesson.takeaways || []).length === 0 && <div style={{ fontSize: 11, color: "#999" }}>Add bullet points learners should remember</div>}
          {(lesson.takeaways || []).map((ta, ti) => (
            <div key={ti} style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ width: 6, height: 6, borderRadius: 3, background: "#0955ff", flexShrink: 0 }} />
              <input style={{ ...inputStyle, flex: 1, padding: "6px 10px", fontSize: 12 }} placeholder="Key takeaway..." value={ta}
                onChange={e => actions.updateTakeaway(mi, li, ti, e.target.value)}
                onFocus={e => e.target.style.borderColor = "#0955ff"} onBlur={e => e.target.style.borderColor = "#e9e9e9"} />
              <button onClick={() => actions.removeTakeaway(mi, li, ti)} style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}><X size={12} color="#999" /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
