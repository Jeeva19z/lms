import { Plus, ArrowLeft } from "lucide-react";
import { LEARNING_PATHS, TYPE_COLORS, TYPE_LABELS } from "../../../data/mockData";
import { Badge, Btn, SectionHead } from "../../../components/ui";
import { useState } from "react";
import { PathBuilder } from "./PathBuilder";

export const PathsView = () => {
  const [building, setBuilding] = useState(false);

  if (building) {
    return (
      <div className="anim">
        <button onClick={() => setBuilding(false)} style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "#666666", fontFamily: "'Inter',sans-serif", marginBottom: 16 }}>
          <ArrowLeft size={15} /> Back to Learning Paths
        </button>
        <SectionHead title="Create Learning Path" sub="Build a sequential training program" />
        <PathBuilder resetBuilder={() => setBuilding(false)} />
      </div>
    );
  }

  return (
    <div className="anim">
      <SectionHead title="Learning Paths" sub={`${LEARNING_PATHS.length} paths`}>
        <Btn icon={Plus} onClick={() => setBuilding(true)}>Create Path</Btn>
      </SectionHead>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {LEARNING_PATHS.map((path, pi) => (
          <div key={path.id} className={`anim d${pi + 1}`} style={{ background: "#fff", borderRadius: 16, border: "1px solid #e9e9e9", overflow: "hidden" }}>
            <div style={{ padding: "14px 18px", borderBottom: "1px solid #e9e9e9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#00006e" }}>{path.name}</div>
              <Badge color={TYPE_COLORS[path.type] || path.color}>{path.typeLabel}</Badge>
            </div>
            {path.steps.map((s, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 11, padding: "11px 18px",
                borderBottom: i < path.steps.length - 1 ? "1px solid #f4f4f4" : "none",
                background: s.status === "active" ? "#0955ff06" : "transparent",
                opacity: s.status === "locked" ? .55 : 1
              }}>
                <div style={{
                  width: 26, height: 26, borderRadius: 13, display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 10, fontWeight: 700,
                  background: s.status === "done" ? "#00006e" : s.status === "active" ? "#0955ff" : "#e9e9e9",
                  color: s.status === "locked" ? "#666666" : "#fff"
                }}>
                  {s.status === "done" ? "✓" : i + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{s.name}</div>
                  <div style={{ fontSize: 10, color: "#666666" }}>{s.lessons} lessons{s.due ? ` · Due ${s.due}` : ""}</div>
                </div>
                <Badge color={s.status === "done" ? "#5ba529" : s.status === "active" ? "#0955ff" : "#999999"}>
                  {s.status === "done" ? "Complete" : s.status === "active" ? "In progress" : "Locked"}
                </Badge>
              </div>
            ))}
          </div>
        ))}
        {/* Create new path card */}
        <div onClick={() => setBuilding(true)} style={{ border: "2px dashed #e9e9e9", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 6, minHeight: 200, cursor: "pointer", transition: "border-color .2s" }}
          onMouseEnter={e => e.currentTarget.style.borderColor = "#0955ff"} onMouseLeave={e => e.currentTarget.style.borderColor = "#e9e9e9"}>
          <Plus size={24} color="#999999" /><span style={{ fontSize: 12, color: "#666666", fontWeight: 500 }}>New learning path</span>
        </div>
      </div>
    </div>
  );
};
