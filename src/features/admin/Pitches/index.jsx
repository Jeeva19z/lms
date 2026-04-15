import { useState } from "react";
import { ArrowLeft, Play, CheckCircle, Clock, Video, Download, ChevronRight } from "lucide-react";
import { StatCard, Badge, Btn, FilterChips, SectionHead } from "../../../components/ui";
import { PitchReviewPanel } from "./PitchReviewPanel";

export const PITCH_SUBMISSIONS = [
  { id: "p1", learner: "Arjun Singh", avatar: "AS", course: "Customer Handling", title: "Product Demo Pitch", date: "18 Mar 2026", duration: "2:34", status: "pending", thumbnail: "🎬", color: "#0955ff" },
  { id: "p2", learner: "Meera Nair", avatar: "MN", course: "Workplace Safety", title: "Safety Protocol Walkthrough", date: "17 Mar 2026", duration: "3:12", status: "reviewed", score: 82, feedback: "Good structure. Work on pacing — the middle section felt rushed. Strong closing.", thumbnail: "🎬", color: "#26ade0" },
  { id: "p3", learner: "Vikram Rao", avatar: "VR", course: "Product Onboarding", title: "Client Onboarding Flow", date: "15 Mar 2026", duration: "4:05", status: "reviewed", score: 91, feedback: "Excellent demonstration. Clear, confident delivery. Minor suggestion: add a recap slide at the end.", thumbnail: "🎬", color: "#5ba529" },
  { id: "p4", learner: "Divya Patel", avatar: "DP", course: "Partner Certification", title: "Partner Value Proposition", date: "14 Mar 2026", duration: "1:58", status: "pending", thumbnail: "🎬", color: "#9b5faa" },
];

export const PitchReviews = ({ setView }) => {
  const [filter, setFilter] = useState("all");
  const [reviewing, setReviewing] = useState(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [scoreVal, setScoreVal] = useState("");

  const filtered = PITCH_SUBMISSIONS.filter(p => filter === "all" || p.status === filter);

  const handleBack = () => {
    setReviewing(null);
    setFeedbackText("");
    setScoreVal("");
  };

  const handleSubmit = () => {
    // In a real app, this would submit the review API
    handleBack();
  };

  if (reviewing) {
    return (
      <PitchReviewPanel
        p={reviewing}
        onBack={handleBack}
        scoreVal={scoreVal}
        setScoreVal={setScoreVal}
        feedbackText={feedbackText}
        setFeedbackText={setFeedbackText}
        onSubmit={handleSubmit}
      />
    );
  }

  return (
    <div className="anim">
      <button onClick={() => setView("courses")} style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "#666666", fontFamily: "'Inter',sans-serif", marginBottom: 14 }}>
        <ArrowLeft size={15} /> Back to Courses
      </button>
      <SectionHead title="Pitch Reviews" sub="Review video submissions from learners">
        <Btn v="secondary" icon={Download}>Export</Btn>
      </SectionHead>
      <div style={{ display: "flex", gap: 14, marginBottom: 18, flexWrap: "wrap" }}>
        <StatCard icon={Video} label="Total Submissions" value={PITCH_SUBMISSIONS.length.toString()} color="#9b5faa" d={1} />
        <StatCard icon={Clock} label="Pending Review" value={PITCH_SUBMISSIONS.filter(p => p.status === "pending").length.toString()} color="#0955ff" d={2} />
        <StatCard icon={CheckCircle} label="Reviewed" value={PITCH_SUBMISSIONS.filter(p => p.status === "reviewed").length.toString()} color="#5ba529" d={3} />
      </div>
      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <FilterChips active={filter} onSelect={setFilter} options={[
          { value: "all", label: `All (${PITCH_SUBMISSIONS.length})` },
          { value: "pending", label: `Pending (${PITCH_SUBMISSIONS.filter(p => p.status === "pending").length})` },
          { value: "reviewed", label: `Reviewed (${PITCH_SUBMISSIONS.filter(p => p.status === "reviewed").length})` },
        ]} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {filtered.map((p, i) => (
          <div key={p.id} className={`anim d${Math.min(i + 1, 4)}`} onClick={() => setReviewing(p)}
            style={{ background: "#fff", borderRadius: 14, padding: 16, border: "1px solid #e9e9e9", display: "flex", alignItems: "center", gap: 16, cursor: "pointer", transition: "all .2s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#0955ff"; e.currentTarget.style.transform = "translateX(3px)" }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#e9e9e9"; e.currentTarget.style.transform = "translateX(0)" }}>
            <div style={{ width: 56, height: 56, borderRadius: 10, background: "#00006e", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", flexShrink: 0 }}>
              <Play size={20} color="#0955ff" />
              <div style={{ position: "absolute", bottom: 4, right: 4, fontSize: 9, fontWeight: 600, color: "#f5f7fc", background: "rgba(0,0,0,.5)", padding: "1px 4px", borderRadius: 3 }}>{p.duration}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{p.title}</div>
              <div style={{ fontSize: 12, color: "#666666", marginTop: 3, display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 20, height: 20, borderRadius: 5, background: `${p.color}20`, color: p.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 700 }}>{p.avatar}</div>
                {p.learner} · {p.course} · {p.date}
              </div>
            </div>
            {p.status === "pending" ? <Badge color="#0955ff">Pending Review</Badge> : <Badge color="#5ba529">Reviewed · {p.score}%</Badge>}
            <ChevronRight size={16} color="#999999" />
          </div>
        ))}
      </div>
    </div>
  );
};
