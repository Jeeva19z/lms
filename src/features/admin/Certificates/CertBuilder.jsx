import { useState } from "react";
import { ArrowLeft, CheckCircle, Upload, Plus, X, Eye, Check } from "lucide-react";
import { DYNAMIC_FIELDS, COURSES } from "../../../data/mockData";
import { Btn } from "../../../components/ui";
import { CertCanvas } from "./CertCanvas";

export const CertBuilder = ({ template, onCancel, onSave, onPreview }) => {
  const [tplName, setTplName] = useState(template?.name || "");
  const [tplFile, setTplFile] = useState(template?.fileName ? { name: template.fileName } : null);
  const [tplFields, setTplFields] = useState(template?.fields || []);
  const [builderStep, setBuilderStep] = useState(0); 
  const [triggerCourses, setTriggerCourses] = useState(template?.courses || []);
  const [minScore, setMinScore] = useState(template?.minScore || 80);
  const [autoIssue, setAutoIssue] = useState(template?.autoIssue !== false);
  const [expiryMonths, setExpiryMonths] = useState(template?.expiryMonths || 0);

  const inputStyle = { width: "100%", padding: "9px 12px", borderRadius: 9, border: "1px solid #e9e9e9", fontSize: 12, fontFamily: "'Inter',sans-serif", color: "#00006e", outline: "none" };
  const labelStyle = { fontSize: 10, fontWeight: 600, color: "#666666", marginBottom: 4, display: "block", textTransform: "uppercase", letterSpacing: ".3px" };

  const addField = (fieldKey) => {
    const def = DYNAMIC_FIELDS.find(f => f.key === fieldKey);
    if (!def || tplFields.find(f => f.key === fieldKey)) return;
    setTplFields([...tplFields, { id: "f" + Date.now(), key: fieldKey, label: def.label, x: 50, y: 30 + tplFields.length * 10, fontSize: fieldKey === "learner_name" ? 28 : fieldKey === "course_name" ? 16 : 12, color: fieldKey === "learner_name" ? "#00006e" : fieldKey === "course_name" ? "#0955ff" : "#666666", fontWeight: fieldKey === "learner_name" ? 700 : fieldKey === "course_name" ? 600 : 400 }]);
  };

  const removeField = (fieldId) => setTplFields(tplFields.filter(f => f.id !== fieldId));
  const updateField = (fieldId, key, value) => setTplFields(tplFields.map(f => f.id === fieldId ? { ...f, [key]: value } : f));
  const toggleTriggerCourse = (courseName) => setTriggerCourses(prev => prev.includes(courseName) ? prev.filter(c => c !== courseName) : [...prev, courseName]);

  const handleSave = () => {
    onSave({
      id: template?.id || "tpl" + Date.now(),
      name: tplName || "Untitled Certificate",
      status: "active",
      courses: triggerCourses,
      fields: tplFields,
      uploaded: !!tplFile,
      fileName: tplFile?.name || "",
      uploadDate: template ? template.uploadDate : new Date().toISOString().split("T")[0],
      minScore, autoIssue, expiryMonths,
    });
  };

  const steps = ["Upload Template", "Place Dynamic Fields", "Trigger Settings"];

  return (
    <div className="anim">
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <button onClick={onCancel} style={{ background: "none", border: "none", cursor: "pointer", color: "#666" }}><ArrowLeft size={18} /></button>
        <div>
          <div style={{ fontFamily: "'Century Gothic','CenturyGothic','AppleGothic',sans-serif", fontSize: 18, fontWeight: 700 }}>{template ? "Edit" : "Create"} Certificate Template</div>
          <div style={{ fontSize: 11, color: "#666666", marginTop: 2 }}>Design your certificate and configure auto-issue triggers</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 4, marginBottom: 24 }}>
        {steps.map((s, i) => (
          <div key={s} onClick={() => { if (i <= builderStep || tplFile) setBuilderStep(i); }} style={{ flex: 1, cursor: (i <= builderStep || tplFile) ? "pointer" : "default", opacity: i <= builderStep ? 1 : .4 }}>
            <div style={{ height: 3, borderRadius: 2, background: i <= builderStep ? "#0955ff" : "#e9e9e9", marginBottom: 6, transition: "background .2s" }} />
            <div style={{ fontSize: 10, fontWeight: i === builderStep ? 700 : 500, color: i === builderStep ? "#00006e" : "#999" }}>{i + 1}. {s}</div>
          </div>
        ))}
      </div>

      {builderStep === 0 && (
        <div style={{ display: "flex", gap: 20 }}>
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: 14 }}>
              <label style={labelStyle}>Template Name</label>
              <input style={inputStyle} value={tplName} onChange={e => setTplName(e.target.value)} placeholder="e.g. RESUL Professional Certificate" />
            </div>
            <label style={labelStyle}>Upload Certificate Design</label>
            <div style={{ border: "2px dashed #e9e9e9", borderRadius: 14, padding: 40, textAlign: "center", background: "#fafafa", cursor: "pointer" }}
              onDragOver={e => e.preventDefault()}
              onDrop={e => { e.preventDefault(); setTplFile(e.dataTransfer.files[0]); }}
            >
              {tplFile ? (
                <div>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: "#5ba52915", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}><CheckCircle size={22} color="#5ba529" /></div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#00006e" }}>{tplFile.name}</div>
                  <button onClick={(e) => { e.stopPropagation(); setTplFile(null); }} style={{ marginTop: 10, fontSize: 10, color: "#e05252", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>Remove & re-upload</button>
                </div>
              ) : (
                <div>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: "#0955ff10", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}><Upload size={22} color="#0955ff" /></div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#00006e" }}>Drop your certificate template here</div>
                </div>
              )}
            </div>
          </div>
          <div style={{ width: 340 }}>
            <label style={labelStyle}>Preview</label>
            <CertCanvas fields={[]} interactive={false} />
          </div>
        </div>
      )}

      {builderStep === 1 && (
        <div style={{ display: "flex", gap: 20 }}>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Certificate Preview — Position your fields</label>
            <CertCanvas fields={tplFields} interactive={true} />
          </div>
          <div style={{ width: 280 }}>
            <label style={labelStyle}>Dynamic Fields</label>
            <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 16 }}>
              {DYNAMIC_FIELDS.map(df => {
                const added = tplFields.find(f => f.key === df.key);
                return (
                  <div key={df.key} onClick={() => !added && addField(df.key)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 8, background: added ? "#f0f7f0" : "#fafafa", border: `1px solid ${added ? "#5ba52930" : "#e9e9e9"}`, cursor: added ? "default" : "pointer" }}>
                    <div style={{ flex: 1, fontSize: 11, fontWeight: 500 }}>{df.label}</div>
                    {added ? (
                      <button onClick={(e) => { e.stopPropagation(); removeField(added.id); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#e05252", padding: 2 }}><X size={12} /></button>
                    ) : <Plus size={12} color="#999" />}
                  </div>
                );
              })}
            </div>
            {tplFields.length > 0 && (
              <div>
                <label style={labelStyle}>Field Settings</label>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 260, overflowY: "auto" }}>
                  {tplFields.map(f => (
                    <div key={f.id} style={{ padding: 10, borderRadius: 8, background: "#fafafa", border: "1px solid #e9e9e9" }}>
                      <div style={{ fontSize: 10, fontWeight: 600, color: "#00006e", marginBottom: 6 }}>{f.label}</div>
                      <div style={{ display: "flex", gap: 6, marginBottom: 6 }}>
                        <div style={{ flex: 1 }}>
                          <span style={{ fontSize: 8 }}>X Pos</span>
                          <input type="range" min={5} max={95} value={f.x} onChange={e => updateField(f.id, "x", +e.target.value)} style={{ width: "100%" }} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <span style={{ fontSize: 8 }}>Y Pos</span>
                          <input type="range" min={5} max={95} value={f.y} onChange={e => updateField(f.id, "y", +e.target.value)} style={{ width: "100%" }} />
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 6 }}>
                        <input type="color" value={f.color} onChange={e => updateField(f.id, "color", e.target.value)} style={{ width: "100%", height: 26 }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {builderStep === 2 && (
        <div style={{ display: "flex", gap: 20 }}>
          <div style={{ flex: 1, maxWidth: 480 }}>
            <div style={{ background: "#fff", borderRadius: 14, padding: 20, border: "1px solid #e9e9e9" }}>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>Auto-Issue Triggers</div>
              <div style={{ marginBottom: 14 }}>
                <label style={labelStyle}>Linked Courses</label>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  {COURSES.map(c => (
                    <label key={c.id} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <input type="checkbox" checked={triggerCourses.includes(c.title)} onChange={() => toggleTriggerCourse(c.title)} />
                      <span style={{ fontSize: 11, fontWeight: 500 }}>{c.title}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={labelStyle}>Minimum Score</label>
                <input type="range" min={0} max={100} value={minScore} onChange={e => setMinScore(+e.target.value)} style={{ width: "100%" }} />
                <div style={{ fontSize: 12 }}>{minScore}%</div>
              </div>
            </div>
          </div>
          <div style={{ width: 340 }}>
            <label style={labelStyle}>Final Preview</label>
            <CertCanvas fields={tplFields} interactive={false} />
          </div>
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24, paddingTop: 16, borderTop: "1px solid #e9e9e9" }}>
        <Btn v="secondary" onClick={() => builderStep > 0 ? setBuilderStep(builderStep - 1) : onCancel()}>
          {builderStep === 0 ? "Cancel" : "← Back"}
        </Btn>
        <div style={{ display: "flex", gap: 8 }}>
          {builderStep === 1 && <Btn v="secondary" icon={Eye} onClick={() => onPreview({ fields: tplFields, name: tplName })}>Preview</Btn>}
          {builderStep < 2 ? (
            <Btn v="primary" onClick={() => setBuilderStep(builderStep + 1)} style={{ opacity: builderStep === 0 && !tplFile && !tplName ? .5 : 1 }}>Next Step →</Btn>
          ) : (
            <Btn v="primary" icon={Check} onClick={handleSave}>Save Template</Btn>
          )}
        </div>
      </div>
    </div>
  );
};
