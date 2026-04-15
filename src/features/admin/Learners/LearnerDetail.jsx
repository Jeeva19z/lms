import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { TYPE_LABELS } from "../../../data/mockData";
import { Badge, Btn, ProgressBar } from "../../../components/ui";

export const LearnerDetail = ({ learner, onBack }) => {
  const [tab, setTab] = useState("progress");
  const s = learner;

  return (
    <div className="anim">
      <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "#666666", fontFamily: "'Inter',sans-serif", marginBottom: 14 }}>
        <ArrowLeft size={15} /> Back to Learners
      </button>
      {/* Learner header */}
      <div style={{ background: "#00006e", borderRadius: 14, padding: "20px 24px", color: "#f5f7fc", display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
        <div style={{ width: 50, height: 50, borderRadius: 14, background: "#fff", color: "#00006e", fontSize: 15, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{s.avatar}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{s.name}</div>
          <div style={{ fontSize: 11, opacity: .6, margin: "3px 0 10px" }}>{s.email} · {TYPE_LABELS[s.type]} · {s.tags.join(", ")}</div>
          <div style={{ display: "flex", gap: 7 }}>
            <Btn v="secondary" style={{ fontSize: 10, padding: "5px 10px", background: "rgba(255,255,255,.15)", color: "#fff", border: "1px solid rgba(255,255,255,.25)" }}>Assign course</Btn>
            <Btn v="secondary" style={{ fontSize: 10, padding: "5px 10px", background: "rgba(255,255,255,.12)", color: "#fff", border: "1px solid rgba(255,255,255,.2)" }}>Send reminder</Btn>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 4 }}>
          {[{ v: `${s.progress}%`, l: "Overall" }, { v: `${s.courses.length}/5`, l: "Courses" }, { v: s.scores.length > 0 ? `${s.scores[s.scores.length - 1].score}%` : "—", l: "Last score" }, { v: `${s.certs.filter(c => c.status === "Delivered").length}🏆`, l: "Certs" }].map(st => (
            <div key={st.l} style={{ background: "rgba(255,255,255,.1)", borderRadius: 8, padding: "8px 10px", textAlign: "center" }}>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{st.v}</div>
              <div style={{ fontSize: 9, opacity: .55 }}>{st.l}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Tabs */}
      <div style={{ display: "flex", gap: 2, background: "#f4f4f4", borderRadius: 10, padding: 3, width: "fit-content", marginBottom: 14 }}>
        {["progress", "scores", "certificates"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: "6px 14px", borderRadius: 8, border: "none", fontSize: 11, fontWeight: tab === t ? 600 : 500,
            fontFamily: "'Inter',sans-serif", cursor: "pointer", textTransform: "capitalize",
            background: tab === t ? "#fff" : "transparent", color: tab === t ? "#00006e" : "#666666", boxShadow: tab === t ? "0 0 0 1px #e9e9e9" : "none", transition: "all .2s"
          }}>{t}</button>
        ))}
      </div>
      {tab === "progress" && (
        <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #e9e9e9", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead><tr style={{ borderBottom: "1px solid #e9e9e9" }}>{["Course", "Lessons", "Progress", "Status"].map(h => <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 10, fontWeight: 600, color: "#666666", textTransform: "uppercase", letterSpacing: ".3px" }}>{h}</th>)}</tr></thead>
            <tbody>{s.courses.map((c, i) => (
              <tr key={i} style={{ borderBottom: i < s.courses.length - 1 ? "1px solid #f4f4f4" : "none" }}>
                <td style={{ padding: "10px 16px", fontWeight: 500 }}>{c.name}</td>
                <td style={{ padding: "10px 16px", color: "#666666" }}>{c.lessons}</td>
                <td style={{ padding: "10px 16px" }}><div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 80 }}><ProgressBar pct={c.progress} /></div><span style={{ fontSize: 11, fontWeight: 600, color: "#0955ff" }}>{c.progress}%</span></div></td>
                <td style={{ padding: "10px 16px" }}><Badge color={c.status === "Complete" ? "#5ba529" : c.status === "In progress" ? "#0955ff" : "#999999"}>{c.status}</Badge></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      {tab === "scores" && (
        <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #e9e9e9", overflow: "hidden" }}>
          {s.scores.length === 0 ? <div style={{ padding: 30, textAlign: "center", color: "#999999", fontSize: 13 }}>No assessment data yet.</div> : (
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead><tr style={{ borderBottom: "1px solid #e9e9e9" }}>{["Module", "Type", "Score", "Result", "Date"].map(h => <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 10, fontWeight: 600, color: "#666666", textTransform: "uppercase", letterSpacing: ".3px" }}>{h}</th>)}</tr></thead>
              <tbody>{s.scores.map((sc, i) => (
                <tr key={i} style={{ borderBottom: i < s.scores.length - 1 ? "1px solid #f4f4f4" : "none" }}>
                  <td style={{ padding: "10px 16px", fontWeight: 500 }}>{sc.module}</td>
                  <td style={{ padding: "10px 16px", color: "#666666" }}>{sc.type}</td>
                  <td style={{ padding: "10px 16px", fontWeight: 600 }}>{sc.score}%</td>
                  <td style={{ padding: "10px 16px" }}><Badge color={sc.result === "Pass" ? "#5ba529" : "#e05252"} filled>{sc.result}</Badge></td>
                  <td style={{ padding: "10px 16px", color: "#666666" }}>{sc.date}</td>
                </tr>
              ))}</tbody>
            </table>
          )}
        </div>
      )}
      {tab === "certificates" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {s.certs.length === 0 ? <div style={{ gridColumn: "1/-1", padding: 30, textAlign: "center", color: "#999999", fontSize: 13 }}>No certificates yet.</div> :
            s.certs.map((ct, i) => (
              <div key={i} style={{ background: "#fff", border: ct.status === "Delivered" ? "2px solid #00006e" : "2px dashed #e9e9e9", borderRadius: 14, padding: 20, textAlign: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "linear-gradient(90deg,#0955ff,#9b5faa,#0955ff)" }} />
                <div style={{ fontSize: 28, margin: "8px 0 6px" }}>{ct.status === "Delivered" ? "🏆" : "🔒"}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#00006e" }}>{ct.name}</div>
                <div style={{ fontSize: 11, color: "#666666", margin: "4px 0 8px" }}>{ct.status === "Delivered" ? `Issued ${ct.date}` : "Pending completion"}</div>
                <Badge color={ct.status === "Delivered" ? "#5ba529" : "#0955ff"}>{ct.status}</Badge>
              </div>
            ))
          }
        </div>
      )}
    </div>
  );
};
