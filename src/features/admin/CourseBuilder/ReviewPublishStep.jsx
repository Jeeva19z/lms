import { CheckCircle, ChevronLeft, Eye, Video, FileText as FileTextIcon, HelpCircle, Package } from "lucide-react";
import { Btn } from "../../../components/ui";
import { TYPE_LABELS } from "../../../data/mockData";

export const ReviewPublishStep = ({ courseData, modules, setStep, setPreviewModule, setView }) => {
  const lessonIcon = (type) => {
    if (type === "video") return <Video size={15} color="#26ade0" />;
    if (type === "text") return <FileTextIcon size={15} color="#0955ff" />;
    if (type === "quiz") return <HelpCircle size={15} color="#9b5faa" />;
    if (type === "scorm") return <Package size={15} color="#5ba529" />;
    return <FileTextIcon size={15} color="#666666" />;
  };

  return (
    <div style={{ maxWidth: 600 }}>
      {/* Course Summary */}
      <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: "1px solid #e9e9e9", marginBottom: 16 }}>
        <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Course Summary</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            { l: "Title", v: courseData.title || "Untitled Course" },
            { l: "Training Type", v: TYPE_LABELS[courseData.type] },
            { l: "Category", v: courseData.category },
            { l: "Modules", v: `${modules.length}` },
            { l: "Total Lessons", v: `${modules.reduce((a, m) => a + m.lessons.length, 0)}` },
            { l: "Quizzes", v: `${modules.reduce((a, m) => a + m.lessons.filter(l => l.type === "quiz").length, 0)}` },
          ].map(r => (
            <div key={r.l} style={{ padding: "10px 14px", borderRadius: 9, background: "#f4f4f4" }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: "#666666", textTransform: "uppercase", letterSpacing: ".3px", marginBottom: 3 }}>{r.l}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#00006e" }}>{r.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Module outline */}
      <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: "1px solid #e9e9e9", marginBottom: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 14 }}>Module Outline</div>
        {modules.map((mod, mi) => (
          <div key={mod.id} style={{ marginBottom: mi < modules.length - 1 ? 14 : 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <div style={{ width: 22, height: 22, borderRadius: 6, background: "#0955ff18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700, color: "#0955ff" }}>{mi + 1}</div>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{mod.title}</span>
              <span style={{ fontSize: 11, color: "#666666" }}>({mod.lessons.length} lessons)</span>
            </div>
            <div style={{ paddingLeft: 30, display: "flex", flexDirection: "column", gap: 3 }}>
              {mod.lessons.map((l, li) => (
                <div key={li} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: "#5A5650" }}>
                  {lessonIcon(l.type)} {l.title}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Btn v="ghost" onClick={() => setStep(1)} icon={ChevronLeft}>Back</Btn>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn v="ghost" icon={Eye} onClick={() => setPreviewModule("all")} style={{ color: "#0955ff" }}>Preview Course</Btn>
          <Btn v="secondary" onClick={() => setView("courses")}>Save as Draft</Btn>
          <Btn v="accent" onClick={() => setView("courses")} icon={CheckCircle}>Publish Course</Btn>
        </div>
      </div>
    </div>
  );
};
