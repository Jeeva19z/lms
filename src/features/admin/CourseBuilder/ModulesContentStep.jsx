import { Eye, Plus, GripVertical, Trash2, ChevronDown, Edit3, Video, Type, HelpCircle, Package, FileText } from "lucide-react";
import { Badge, Btn } from "../../../components/ui";
import { inputStyle } from "./styles";
import { VideoEditorPanel } from "./VideoEditorPanel";
import { TextEditorPanel } from "./TextEditorPanel";
import { ScormEditorPanel } from "./ScormEditorPanel";

export const ModulesContentStep = ({ modules, editingLesson, setEditingLesson, editingContent, setEditingContent, setPreviewModule, actions, setStep }) => {
  const lessonIcon = (type) => {
    if (type === "video") return <Video size={15} color="#26ade0" />;
    if (type === "text") return <FileText size={15} color="#0955ff" />;
    if (type === "quiz") return <HelpCircle size={15} color="#9b5faa" />;
    if (type === "scorm") return <Package size={15} color="#5ba529" />;
    return <FileText size={15} color="#666666" />;
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>Modules ({modules.length})</div>
        <div style={{ display: "flex", gap: 8 }}>
          {modules.some(m => m.lessons.length > 0) && <Btn v="ghost" icon={Eye} onClick={() => setPreviewModule("all")} style={{ color: "#0955ff", fontSize: 11 }}>Preview Course</Btn>}
          <Btn v="secondary" icon={Plus} onClick={actions.addModule}>Add Module</Btn>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {modules.map((mod, mi) => (
          <div key={mod.id} style={{ background: "#fff", borderRadius: 14, border: "1px solid #e9e9e9", overflow: "hidden" }}>
            <div style={{ padding: "12px 16px", borderBottom: mod.expanded ? "1px solid #e9e9e9" : "none", display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
              onClick={() => actions.toggleModule(mi)}>
              <GripVertical size={14} color="#d1d3dc" />
              <div style={{ width: 28, height: 28, borderRadius: 7, background: "#0955ff18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#0955ff" }}>{mi + 1}</div>
              {editingLesson?.moduleIdx === mi && editingLesson?.lessonIdx === -1 ? (
                <input autoFocus style={{ flex: 1, ...inputStyle, padding: "5px 8px", fontSize: 13, fontWeight: 600 }} value={mod.title}
                  onChange={e => actions.updateModuleTitle(mi, e.target.value)}
                  onBlur={() => setEditingLesson(null)} onKeyDown={e => { if (e.key === "Enter") setEditingLesson(null) }}
                  onClick={e => e.stopPropagation()} />
              ) : (
                <div style={{ flex: 1, fontSize: 13, fontWeight: 600 }} onDoubleClick={(e) => { e.stopPropagation(); setEditingLesson({ moduleIdx: mi, lessonIdx: -1 }) }}>{mod.title}</div>
              )}
              <span style={{ fontSize: 11, color: "#666666" }}>{mod.lessons.length} lessons</span>
              {mod.lessons.length > 0 && (
                <button onClick={e => { e.stopPropagation(); setPreviewModule(mi) }} title="Preview module"
                  style={{ background: "#0955ff10", border: "1px solid #0955ff30", borderRadius: 6, cursor: "pointer", padding: "3px 8px", display: "flex", alignItems: "center", gap: 4, fontSize: 10, fontWeight: 600, color: "#0955ff", fontFamily: "'Inter',sans-serif", transition: "all .15s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#0955ff20" }} onMouseLeave={e => { e.currentTarget.style.background = "#0955ff10" }}>
                  <Eye size={12} /> Preview
                </button>
              )}
              <button onClick={e => { e.stopPropagation(); actions.removeModule(mi) }} style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}><Trash2 size={14} color="#e05252" /></button>
              <ChevronDown size={16} color="#666666" style={{ transform: mod.expanded ? "rotate(180deg)" : "rotate(0)", transition: "transform .2s" }} />
            </div>

            {mod.expanded && (
              <div>
                {mod.lessons.map((lesson, li) => (
                  <div key={lesson.id}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px 10px 56px", borderBottom: "1px solid #f4f4f4", transition: "background .1s" }}
                      onMouseEnter={e => e.currentTarget.style.background = "#f0f8ff"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      <GripVertical size={12} color="#d1d3dc" />
                      {lessonIcon(lesson.type)}
                      {editingLesson?.moduleIdx === mi && editingLesson?.lessonIdx === li ? (
                        <input autoFocus style={{ flex: 1, ...inputStyle, padding: "4px 8px", fontSize: 12 }} value={lesson.title}
                          onChange={e => actions.updateLessonTitle(mi, li, e.target.value)}
                          onBlur={() => setEditingLesson(null)} onKeyDown={e => { if (e.key === "Enter") setEditingLesson(null) }} />
                      ) : (
                        <div style={{ flex: 1, fontSize: 12, fontWeight: 500, cursor: "pointer" }} onDoubleClick={() => setEditingLesson({ moduleIdx: mi, lessonIdx: li })} onClick={() => { if (lesson.type !== "quiz") setEditingContent({ moduleIdx: mi, lessonIdx: li }) }}>{lesson.title}</div>
                      )}
                      <Badge color={lesson.type === "video" ? "#26ade0" : lesson.type === "quiz" ? "#9b5faa" : lesson.type === "scorm" ? "#5ba529" : "#0955ff"}>{lesson.type}</Badge>
                      {lesson.type === "quiz" && <button onClick={() => actions.setQuizBuilder({ moduleIdx: mi, lessonIdx: li })} style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}><Edit3 size={13} color="#9b5faa" /></button>}
                      <button onClick={() => actions.removeLesson(mi, li)} style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}><Trash2 size={13} color="#e05252" /></button>
                    </div>

                    {editingContent?.moduleIdx === mi && editingContent?.lessonIdx === li && lesson.type !== "quiz" && (
                      <div style={{ background: "#fafbfc", borderTop: "1px solid #e9e9e9", padding: "24px 20px 20px", borderBottom: "1px solid #e9e9e9" }}>
                        {lesson.type === "video" && <VideoEditorPanel lesson={lesson} mi={mi} li={li} actions={actions} />}
                        {lesson.type === "text" && <TextEditorPanel lesson={lesson} mi={mi} li={li} actions={actions} />}
                        {lesson.type === "scorm" && <ScormEditorPanel lesson={lesson} mi={mi} li={li} actions={actions} />}

                        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 18, paddingTop: 14, borderTop: "1px solid #e9e9e9" }}>
                          <button onClick={() => setEditingContent(null)} style={{ padding: "8px 20px", borderRadius: 8, background: "#00006e", color: "#fff", border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, fontFamily: "'Inter',sans-serif", transition: "opacity .15s" }}
                            onMouseEnter={e => e.currentTarget.style.opacity = ".85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>Done</button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                <div style={{ padding: "10px 16px 12px 56px", display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {[
                    { type: "video", icon: Video, label: "Video", color: "#26ade0" },
                    { type: "text", icon: Type, label: "Text", color: "#0955ff" },
                    { type: "quiz", icon: HelpCircle, label: "Quiz", color: "#9b5faa" },
                    { type: "scorm", icon: Package, label: "SCORM", color: "#5ba529" },
                  ].map(lt => (
                    <button key={lt.type} onClick={() => actions.addLesson(mi, lt.type)} style={{
                      display: "flex", alignItems: "center", gap: 5, padding: "5px 10px", borderRadius: 7, fontSize: 11,
                      border: `1px dashed ${lt.color}60`, background: "transparent", color: lt.color, fontWeight: 500,
                      cursor: "pointer", fontFamily: "'Inter',sans-serif", transition: "all .2s"
                    }}
                      onMouseEnter={e => { e.currentTarget.style.background = `${lt.color}10`; e.currentTarget.style.borderStyle = "solid" }}
                      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderStyle = "dashed" }}>
                      <lt.icon size={13} /> + {lt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div onClick={actions.addModule} style={{ border: "2px dashed #e9e9e9", borderRadius: 14, padding: 18, textAlign: "center", cursor: "pointer", marginTop: 12, transition: "border-color .2s" }}
        onMouseEnter={e => e.currentTarget.style.borderColor = "#0955ff"} onMouseLeave={e => e.currentTarget.style.borderColor = "#e9e9e9"}>
        <Plus size={18} color="#999999" style={{ margin: "0 auto 4px" }} />
        <div style={{ fontSize: 12, color: "#666666", fontWeight: 500 }}>Add Module</div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 22 }}>
        <Btn v="ghost" onClick={() => setStep(0)}>Back</Btn>
        <Btn v="accent" onClick={() => setStep(2)}>Next: Review</Btn>
      </div>
    </div>
  );
};
