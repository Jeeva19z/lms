import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { SectionHead } from "../../../components/ui";
import { CoursePlayer } from "../../shared";
import { CourseDetailsStep } from "./CourseDetailsStep";
import { ModulesContentStep } from "./ModulesContentStep";
import { QuizBuilderStep } from "./QuizBuilderStep";
import { ReviewPublishStep } from "./ReviewPublishStep";

export const CourseBuilder = ({ setView }) => {
  const [step, setStep] = useState(0); 
  const [courseData, setCourseData] = useState({ title: "", type: "emp", category: "Product", desc: "" });
  const [modules, setModules] = useState([
    {
      id: 1, title: "Module 1 — Introduction", expanded: true, lessons: [
        { id: 1, title: "Welcome Video", type: "video", duration: "5m", videoUrl: "", videoDuration: "", transcript: "", resources: [] },
        { id: 2, title: "Course Overview", type: "text", duration: "10m", textContent: "", readingTime: "", takeaways: [] },
      ]
    },
  ]);
  const [editingLesson, setEditingLesson] = useState(null); 
  const [editingContent, setEditingContent] = useState(null); 
  const [previewModule, setPreviewModule] = useState(null); 
  const [quizBuilder, setQuizBuilder] = useState(null); 
  const [quizQuestions, setQuizQuestions] = useState([
    { type: "mc", question: "Sample question?", options: ["Option A", "Option B", "Option C", "Option D"], correct: 0 },
  ]);

  const actions = {
    addModule: () => setModules(prev => [...prev, { id: Date.now(), title: `Module ${prev.length + 1} — New Module`, expanded: true, lessons: [] }]),
    addLesson: (moduleIdx, type) => {
      const updated = [...modules];
      const titles = { video: "New Video Lesson", text: "New Text Lesson", quiz: "New Quiz", scorm: "SCORM Package" };
      const lesson = { id: Date.now(), title: titles[type], type, duration: "0m" };
      if (type === "video") { lesson.videoSource = "upload"; lesson.videoUrl = ""; lesson.videoDuration = ""; lesson.transcript = ""; lesson.resources = []; }
      if (type === "text") { lesson.textContent = ""; lesson.readingTime = ""; lesson.takeaways = []; lesson.resources = []; }
      updated[moduleIdx].lessons.push(lesson);
      setModules(updated);
    },
    removeLesson: (moduleIdx, lessonIdx) => {
      const updated = [...modules];
      updated[moduleIdx].lessons.splice(lessonIdx, 1);
      setModules(updated);
    },
    removeModule: (moduleIdx) => setModules(prev => prev.filter((_, i) => i !== moduleIdx)),
    updateLessonTitle: (moduleIdx, lessonIdx, title) => {
      const updated = [...modules];
      updated[moduleIdx].lessons[lessonIdx].title = title;
      setModules(updated);
    },
    updateModuleTitle: (moduleIdx, title) => {
      const updated = [...modules];
      updated[moduleIdx].title = title;
      setModules(updated);
    },
    toggleModule: (moduleIdx) => {
      const updated = [...modules];
      updated[moduleIdx].expanded = !updated[moduleIdx].expanded;
      setModules(updated);
    },
    updateLessonContent: (moduleIdx, lessonIdx, field, value) => {
      const updated = [...modules];
      updated[moduleIdx].lessons[lessonIdx][field] = value;
      setModules(updated);
    },
    addResource: (moduleIdx, lessonIdx) => {
      const updated = [...modules];
      if (!updated[moduleIdx].lessons[lessonIdx].resources) updated[moduleIdx].lessons[lessonIdx].resources = [];
      updated[moduleIdx].lessons[lessonIdx].resources.push({ name: "", type: "pdf" });
      setModules(updated);
    },
    removeResource: (moduleIdx, lessonIdx, resIdx) => {
      const updated = [...modules];
      updated[moduleIdx].lessons[lessonIdx].resources.splice(resIdx, 1);
      setModules(updated);
    },
    updateResource: (moduleIdx, lessonIdx, resIdx, field, value) => {
      const updated = [...modules];
      updated[moduleIdx].lessons[lessonIdx].resources[resIdx][field] = value;
      setModules(updated);
    },
    addTakeaway: (moduleIdx, lessonIdx) => {
      const updated = [...modules];
      if (!updated[moduleIdx].lessons[lessonIdx].takeaways) updated[moduleIdx].lessons[lessonIdx].takeaways = [];
      updated[moduleIdx].lessons[lessonIdx].takeaways.push("");
      setModules(updated);
    },
    removeTakeaway: (moduleIdx, lessonIdx, taIdx) => {
      const updated = [...modules];
      updated[moduleIdx].lessons[lessonIdx].takeaways.splice(taIdx, 1);
      setModules(updated);
    },
    updateTakeaway: (moduleIdx, lessonIdx, taIdx, value) => {
      const updated = [...modules];
      updated[moduleIdx].lessons[lessonIdx].takeaways[taIdx] = value;
      setModules(updated);
    },
    setQuizBuilder,
    addQuestion: (type) => {
      const base = { type, question: "", correct: 0 };
      if (type === "mc") base.options = ["", "", "", ""];
      if (type === "tf") base.options = ["True", "False"];
      if (type === "freetext") base.options = [];
      setQuizQuestions(prev => [...prev, base]);
    },
    updateQuestion: (idx, field, value) => setQuizQuestions(prev => prev.map((q, i) => i === idx ? { ...q, [field]: value } : q)),
    updateOption: (qIdx, oIdx, value) => setQuizQuestions(prev => prev.map((q, i) => {
      if (i !== qIdx) return q;
      const opts = [...q.options];
      opts[oIdx] = value;
      return { ...q, options: opts };
    })),
    removeQuestion: (idx) => setQuizQuestions(prev => prev.filter((_, i) => i !== idx)),
  };

  const buildPreviewData = (moduleIdx) => {
    const mods = moduleIdx === "all" ? modules : [modules[moduleIdx]];
    return mods.map(mod => ({
      moduleId: mod.id,
      moduleName: mod.title,
      lessons: mod.lessons.map(les => ({
        id: les.id,
        title: les.title,
        type: les.type === "scorm" ? "video" : les.type, 
        duration: les.videoDuration || les.readingTime || les.duration || "—",
        description: les.textContent ? les.textContent.substring(0, 120) + "..." : `Preview of "${les.title}"`,
        videoDuration: les.videoDuration || "0:00",
        transcript: les.transcript || "No transcript available yet.",
        resources: (les.resources || []).map(r => ({ name: r.name || "Untitled", type: r.type?.toUpperCase() || "PDF" })),
        keyPoints: les.takeaways || [],
        textContent: les.textContent || "Content will appear here once authored.",
      }))
    }));
  };

  const steps = ["Course Details", "Modules & Content", "Review & Publish"];

  return (
    <div className="anim">
      <button onClick={() => setView("courses")} style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "#666666", fontFamily: "'Inter',sans-serif", marginBottom: 16 }}>
        <ArrowLeft size={15} /> Back to Courses
      </button>
      <SectionHead title="Create Course" sub="Build your course step by step" />

      <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 28 }}>
        {steps.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center" }}>
            <div onClick={() => setStep(i)} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", padding: "8px 16px", borderRadius: 10, background: step === i ? "#00006e" : step > i ? "#5ba52918" : "#f4f4f4", transition: "all .2s" }}>
              <div style={{ width: 24, height: 24, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, background: step === i ? "#0955ff" : step > i ? "#5ba529" : "#e9e9e9", color: step === i || step > i ? "#fff" : "#666666" }}>
                {step > i ? <Check size={12} /> : i + 1}
              </div>
              <span style={{ fontSize: 12, fontWeight: step === i ? 600 : 400, color: step === i ? "#f5f7fc" : step > i ? "#5ba529" : "#666666" }}>{s}</span>
            </div>
            {i < steps.length - 1 && <div style={{ width: 32, height: 1, background: "#e9e9e9" }} />}
          </div>
        ))}
      </div>

      {step === 0 && <CourseDetailsStep courseData={courseData} setCourseData={setCourseData} onNext={() => setStep(1)} />}

      {step === 1 && !quizBuilder && (
        <ModulesContentStep 
          modules={modules}
          editingLesson={editingLesson} setEditingLesson={setEditingLesson}
          editingContent={editingContent} setEditingContent={setEditingContent}
          setPreviewModule={setPreviewModule}
          actions={actions}
          setStep={setStep}
        />
      )}

      {step === 1 && quizBuilder && (
        <QuizBuilderStep quizQuestions={quizQuestions} actions={actions} />
      )}

      {step === 2 && (
        <ReviewPublishStep courseData={courseData} modules={modules} setStep={setStep} setPreviewModule={setPreviewModule} setView={setView} />
      )}

      {previewModule !== null && modules.some(m => m.lessons.length > 0) && (
        <CoursePlayer
          onClose={() => setPreviewModule(null)}
          lessonData={buildPreviewData(previewModule)}
          startModuleIdx={0}
        />
      )}
    </div>
  );
};
