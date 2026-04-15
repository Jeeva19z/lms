import { Play, CheckCircle, ArrowLeft, Check } from "lucide-react";
import { Btn } from "../../../components/ui";

export const PitchReviewPanel = ({ p, onBack, scoreVal, setScoreVal, feedbackText, setFeedbackText, onSubmit }) => {
  return (
    <div className="anim">
      <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "#666666", fontFamily: "'Inter',sans-serif", marginBottom: 14 }}>
        <ArrowLeft size={15} /> Back to all pitches
      </button>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20 }}>
        {/* Video area */}
        <div>
          <div style={{ background: "#00006e", borderRadius: 16, height: 340, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", marginBottom: 16 }}>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,#00006e80,#1a1816)" }} />
            <div style={{ position: "relative", textAlign: "center", color: "#f5f7fc" }}>
              <div style={{ width: 64, height: 64, borderRadius: 32, background: "rgba(212,165,116,.2)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", cursor: "pointer", transition: "background .2s" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(212,165,116,.4)"} onMouseLeave={e => e.currentTarget.style.background = "rgba(212,165,116,.2)"}>
                <Play size={28} color="#0955ff" />
              </div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{p.title}</div>
              <div style={{ fontSize: 12, opacity: .6, marginTop: 4 }}>{p.duration} · Submitted {p.date}</div>
            </div>
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{p.title}</div>
          <div style={{ fontSize: 12, color: "#666666", marginBottom: 16 }}>{p.learner} · {p.course} · {p.duration}</div>

          {p.status === "reviewed" && p.feedback && (
            <div style={{ background: "#5ba52910", border: "1px solid #5ba52930", borderRadius: 12, padding: 16, marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <CheckCircle size={16} color="#5ba529" />
                <span style={{ fontSize: 13, fontWeight: 600, color: "#5ba529" }}>Reviewed — Score: {p.score}%</span>
              </div>
              <p style={{ fontSize: 13, color: "#5A5650", lineHeight: 1.6 }}>{p.feedback}</p>
            </div>
          )}
        </div>

        {/* Review panel */}
        <div>
          <div style={{ background: "#fff", borderRadius: 16, padding: 20, border: "1px solid #e9e9e9", position: "sticky", top: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 14 }}>Review This Pitch</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: 12, borderRadius: 10, background: "#f4f4f4", marginBottom: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: `${p.color}20`, color: p.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>{p.avatar}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{p.learner}</div>
                <div style={{ fontSize: 11, color: "#666666" }}>{p.course}</div>
              </div>
            </div>
            <div style={{ marginBottom: 12 }}>
              <label style={{ fontSize: 10, fontWeight: 600, color: "#666666", marginBottom: 5, display: "block", textTransform: "uppercase", letterSpacing: ".3px" }}>Score (0-100)</label>
              <input type="number" min="0" max="100" value={scoreVal} onChange={e => setScoreVal(e.target.value)} placeholder="e.g. 85"
                style={{ width: "100%", padding: "10px 13px", borderRadius: 9, border: "1px solid #e9e9e9", fontSize: 13, fontFamily: "'Inter',sans-serif", color: "#00006e", outline: "none" }}
                onFocus={e => e.target.style.borderColor = "#0955ff"} onBlur={e => e.target.style.borderColor = "#e9e9e9"} />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 10, fontWeight: 600, color: "#666666", marginBottom: 5, display: "block", textTransform: "uppercase", letterSpacing: ".3px" }}>Feedback</label>
              <textarea value={feedbackText} onChange={e => setFeedbackText(e.target.value)} placeholder="Share your feedback on delivery, content, and areas for improvement..."
                style={{ width: "100%", padding: "10px 13px", borderRadius: 9, border: "1px solid #e9e9e9", fontSize: 12, fontFamily: "'Inter',sans-serif", color: "#00006e", outline: "none", height: 120, resize: "vertical" }}
                onFocus={e => e.target.style.borderColor = "#0955ff"} onBlur={e => e.target.style.borderColor = "#e9e9e9"} />
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Btn v="secondary" style={{ flex: 1, justifyContent: "center" }} onClick={onBack}>Cancel</Btn>
              <Btn v="accent" style={{ flex: 1, justifyContent: "center" }} icon={Check} onClick={onSubmit}>Submit Review</Btn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
