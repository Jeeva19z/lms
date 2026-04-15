import { useState } from "react";
import { Plus, Route, ChevronDown, Trash2, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { COURSES, TYPE_COLORS, TYPE_LABELS } from "../../../data/mockData";
import { Btn, SearchInput, Badge } from "../../../components/ui";
import { ToggleLeft } from "lucide-react";

const inputStyle = { width: "100%", padding: "10px 13px", borderRadius: 9, border: "1px solid #e9e9e9", fontSize: 13, fontFamily: "'Inter',sans-serif", color: "#00006e", outline: "none", transition: "border-color .2s" };
const labelStyle = { fontSize: 10, fontWeight: 600, color: "#666666", marginBottom: 5, display: "block", textTransform: "uppercase", letterSpacing: ".3px" };

export const PathBuilder = ({ resetBuilder }) => {
  const [step, setStep] = useState(0); // 0=details, 1=add courses, 2=review
  const [pathData, setPathData] = useState({ name: "", type: "emp", desc: "" });
  const [pathSteps, setPathSteps] = useState([]);
  const [courseSearch, setCourseSearch] = useState("");

  const addCourseToPath = (course) => {
    if (pathSteps.find(s => s.courseId === course.id)) return;
    setPathSteps(prev => [...prev, { courseId: course.id, name: course.title, lessons: course.modules, duration: course.duration }]);
  };
  const removeCourseFromPath = (idx) => setPathSteps(prev => prev.filter((_, i) => i !== idx));
  const moveStep = (idx, dir) => {
    const updated = [...pathSteps];
    const target = idx + dir;
    if (target < 0 || target >= updated.length) return;
    [updated[idx], updated[target]] = [updated[target], updated[idx]];
    setPathSteps(updated);
  };

  const builderSteps = ["Path Details", "Add Courses", "Review & Publish"];
  const availableCourses = COURSES.filter(c =>
    !pathSteps.find(s => s.courseId === c.id) &&
    (courseSearch === "" || c.title.toLowerCase().includes(courseSearch.toLowerCase()))
  );

  return (
    <div className="anim">
      {/* Step indicator */}
      <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 28 }}>
        {builderSteps.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center" }}>
            <div onClick={() => { if (i < step || (i === 1 && pathData.name)) setStep(i) }} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", padding: "8px 16px", borderRadius: 10, background: step === i ? "#00006e" : step > i ? "#5ba52918" : "#f4f4f4", transition: "all .2s" }}>
              <div style={{ width: 24, height: 24, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, background: step === i ? "#0955ff" : step > i ? "#5ba529" : "#e9e9e9", color: step === i || step > i ? "#fff" : "#666666" }}>
                {step > i ? <Check size={12} /> : i + 1}
              </div>
              <span style={{ fontSize: 12, fontWeight: step === i ? 600 : 400, color: step === i ? "#fff" : step > i ? "#5ba529" : "#666666" }}>{s}</span>
            </div>
            {i < builderSteps.length - 1 && <div style={{ width: 32, height: 1, background: "#e9e9e9" }} />}
          </div>
        ))}
      </div>

      {step === 0 && (
        <div style={{ maxWidth: 560 }}>
          <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: "1px solid #e9e9e9" }}>
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 18 }}>Path Information</div>
            <div style={{ marginBottom: 14 }}>
              <label style={labelStyle}>Path Name</label>
              <input style={inputStyle} placeholder="e.g. Employee Onboarding Path" value={pathData.name} onChange={e => setPathData(p => ({ ...p, name: e.target.value }))}
                onFocus={e => e.target.style.borderColor = "#0955ff"} onBlur={e => e.target.style.borderColor = "#e9e9e9"} />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={labelStyle}>Training Type</label>
              <select style={inputStyle} value={pathData.type} onChange={e => setPathData(p => ({ ...p, type: e.target.value }))}>
                <option value="emp">Employee</option><option value="cli">Client</option><option value="par">Partner</option>
              </select>
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={labelStyle}>Description</label>
              <textarea style={{ ...inputStyle, height: 80, resize: "vertical" }} placeholder="Describe the learning objectives and target audience..." value={pathData.desc} onChange={e => setPathData(p => ({ ...p, desc: e.target.value }))}
                onFocus={e => e.target.style.borderColor = "#0955ff"} onBlur={e => e.target.style.borderColor = "#e9e9e9"} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
              <div><label style={labelStyle}>Completion Deadline (optional)</label><input style={inputStyle} type="date" /></div>
              <div><label style={labelStyle}>Auto-enroll new learners?</label>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                  <ToggleLeft size={22} color="#999999" style={{ cursor: "pointer" }} />
                  <span style={{ fontSize: 12, color: "#666666" }}>Off</span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 18 }}>
              <Btn v="accent" onClick={() => setStep(1)}>Next: Add Courses <ChevronRight size={14} /></Btn>
            </div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div style={{ display: "flex", gap: 20 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Path Sequence ({pathSteps.length} courses)</div>
            {pathSteps.length === 0 ? (
              <div style={{ border: "2px dashed #e9e9e9", borderRadius: 14, padding: "36px 20px", textAlign: "center" }}>
                <Route size={28} color="#999999" style={{ margin: "0 auto 8px" }} />
                <div style={{ fontSize: 13, color: "#666666", fontWeight: 500 }}>No courses added yet</div>
                <div style={{ fontSize: 11, color: "#999999", marginTop: 3 }}>Select courses from the right to build your path</div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {pathSteps.map((ps, i) => (
                  <div key={ps.courseId} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderRadius: 11, background: "#fff", border: "1px solid #e9e9e9" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                      <button onClick={() => moveStep(i, -1)} disabled={i === 0} style={{ background: "none", border: "none", cursor: i === 0 ? "default" : "pointer", opacity: i === 0 ? .3 : 1, padding: 0, lineHeight: 1 }}>
                        <ChevronDown size={14} color="#666666" style={{ transform: "rotate(180deg)" }} />
                      </button>
                      <button onClick={() => moveStep(i, 1)} disabled={i === pathSteps.length - 1} style={{ background: "none", border: "none", cursor: i === pathSteps.length - 1 ? "default" : "pointer", opacity: i === pathSteps.length - 1 ? .3 : 1, padding: 0, lineHeight: 1 }}>
                        <ChevronDown size={14} color="#666666" />
                      </button>
                    </div>
                    <div style={{ width: 28, height: 28, borderRadius: 14, background: "#00006e", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, fontWeight: 600 }}>{ps.name}</div>
                      <div style={{ fontSize: 10, color: "#666666" }}>{ps.lessons} lessons · {ps.duration}</div>
                    </div>
                    {i < pathSteps.length - 1 && (
                      <div style={{ position: "absolute", left: 47, bottom: -8, width: 1, height: 8, background: "#e9e9e9" }} />
                    )}
                    <button onClick={() => removeCourseFromPath(i)} style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}><Trash2 size={14} color="#e05252" /></button>
                  </div>
                ))}
              </div>
            )}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 22 }}>
              <Btn v="ghost" onClick={() => setStep(0)} icon={ChevronLeft}>Back</Btn>
              <Btn v="accent" onClick={() => setStep(2)} style={{ opacity: pathSteps.length < 2 ? .5 : 1 }}>Next: Review <ChevronRight size={14} /></Btn>
            </div>
          </div>
          <div style={{ width: 320 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Course Catalog</div>
            <SearchInput value={courseSearch} onChange={setCourseSearch} placeholder="Search courses..." />
            <div style={{ display: "flex", flexDirection: "column", gap: 5, marginTop: 12, maxHeight: 420, overflowY: "auto" }}>
              {availableCourses.map(c => (
                <div key={c.id} onClick={() => addCourseToPath(c)}
                  style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, border: "1px solid #e9e9e9", cursor: "pointer", transition: "all .15s", background: "#fff" }}>
                  <div style={{ fontSize: 20, width: 32, textAlign: "center" }}>{c.thumbnail}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.title}</div>
                    <div style={{ fontSize: 10, color: "#666666" }}>{c.modules} lessons · {c.duration}</div>
                  </div>
                  <Plus size={16} color="#0955ff" />
                </div>
              ))}
              {availableCourses.length === 0 && (
                <div style={{ padding: 20, textAlign: "center", fontSize: 12, color: "#999999" }}>
                  {courseSearch ? "No matching courses" : "All courses added"}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div style={{ maxWidth: 600 }}>
          <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #e9e9e9", overflow: "hidden" }}>
            <div style={{ padding: "18px 22px", borderBottom: "1px solid #e9e9e9" }}>
              <div style={{ fontFamily: "'Century Gothic','CenturyGothic','AppleGothic',sans-serif", fontSize: 20, fontWeight: 700 }}>{pathData.name || "Untitled Path"}</div>
              <div style={{ fontSize: 12, color: "#666666", marginTop: 4 }}>{pathData.desc || "No description provided"}</div>
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <Badge color={TYPE_COLORS[pathData.type]}>{TYPE_LABELS[pathData.type]}</Badge>
                <Badge color="#0955ff">{pathSteps.length} courses</Badge>
                <Badge color="#666666">{pathSteps.reduce((a, s) => a + s.lessons, 0)} total lessons</Badge>
              </div>
            </div>
            <div style={{ padding: "16px 22px" }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#666666", textTransform: "uppercase", letterSpacing: ".3px", marginBottom: 12 }}>Course Sequence</div>
              {pathSteps.map((ps, i) => (
                <div key={ps.courseId}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0" }}>
                    <div style={{ width: 28, height: 28, borderRadius: 14, background: "#00006e", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{ps.name}</div>
                      <div style={{ fontSize: 11, color: "#666666" }}>{ps.lessons} lessons · {ps.duration}</div>
                    </div>
                    {i === 0 && <Badge color="#5ba529">Start</Badge>}
                    {i === pathSteps.length - 1 && i > 0 && <Badge color="#0955ff">Final</Badge>}
                  </div>
                  {i < pathSteps.length - 1 && (
                    <div style={{ marginLeft: 14, width: 1, height: 12, background: "#e9e9e9" }} />
                  )}
                </div>
              ))}
            </div>
            <div style={{ padding: "14px 22px", borderTop: "1px solid #e9e9e9", background: "#f4f4f4" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>Sequential enforcement</div>
                  <div style={{ fontSize: 11, color: "#666666" }}>Learners must complete courses in order</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 36, height: 20, borderRadius: 10, background: "#5ba529", padding: 2, cursor: "pointer" }}>
                    <div style={{ width: 16, height: 16, borderRadius: 8, background: "#fff", marginLeft: 16, transition: "margin .2s" }} />
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: "#5ba529" }}>On</span>
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 22 }}>
            <Btn v="ghost" onClick={() => setStep(1)} icon={ChevronLeft}>Back</Btn>
            <div style={{ display: "flex", gap: 8 }}>
              <Btn v="secondary" onClick={resetBuilder}>Save as Draft</Btn>
              <Btn v="accent" icon={Check} onClick={resetBuilder}>Publish Path</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
