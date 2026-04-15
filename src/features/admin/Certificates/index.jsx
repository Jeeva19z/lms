import { useState } from "react";
import { Award, BookOpen, CheckCircle, Clock, Copy, Download, Edit3, Eye, FileText, Plus, X } from "lucide-react";
import { CERTIFICATES, CERT_TEMPLATES, DYNAMIC_FIELDS } from "../../../data/mockData";
import { Badge, Btn, SectionHead, StatCard } from "../../../components/ui";
import { CertBuilder } from "./CertBuilder";
import { CertCanvas } from "./CertCanvas";

// Re-export here for backward compatibility if needed
export { CERT_TEMPLATES, DYNAMIC_FIELDS };

export const CertsView = () => {
  const [tab, setTab] = useState("templates"); // templates | issued
  const [templates, setTemplates] = useState(CERT_TEMPLATES);
  const [showBuilder, setShowBuilder] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [previewTemplate, setPreviewTemplate] = useState(null);

  const openBuilder = (template) => {
    setEditingTemplate(template);
    setShowBuilder(true);
  };

  const saveTemplate = (newTpl) => {
    if (editingTemplate) {
      setTemplates(templates.map(t => t.id === editingTemplate.id ? newTpl : t));
    } else {
      setTemplates([...templates, newTpl]);
    }
    setShowBuilder(false);
  };

  if (showBuilder) {
    return (
      <CertBuilder 
        template={editingTemplate}
        onCancel={() => setShowBuilder(false)}
        onSave={saveTemplate}
        onPreview={setPreviewTemplate}
      />
    );
  }

  if (previewTemplate) {
    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 900, background: "rgba(0,0,0,.6)", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)" }} onClick={() => setPreviewTemplate(null)}>
        <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 16, padding: 28, width: 680, maxHeight: "90vh", overflowY: "auto", animation: "scaleIn .25s ease-out" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 15, fontWeight: 700, fontFamily: "'Century Gothic','CenturyGothic','AppleGothic',sans-serif" }}>Certificate Preview</div>
            <button onClick={() => setPreviewTemplate(null)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={18} color="#999" /></button>
          </div>
          <CertCanvas fields={previewTemplate.fields} interactive={false} />
          <div style={{ marginTop: 14, fontSize: 10, color: "#999", textAlign: "center" }}>This preview uses sample data. Actual certificates will populate with real learner information.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="anim">
      <SectionHead title="Certificates" sub="Manage templates and view issued credentials">
        <Btn v="primary" icon={Plus} onClick={() => openBuilder(null)}>New Template</Btn>
      </SectionHead>

      <div style={{ display: "flex", gap: 0, marginBottom: 20, borderBottom: "2px solid #e9e9e9" }}>
        {[{ id: "templates", label: "Templates", icon: FileText }, { id: "issued", label: "Issued Certificates", icon: Award }].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "10px 18px", fontSize: 12, fontWeight: tab === t.id ? 600 : 500, color: tab === t.id ? "#0955ff" : "#666", background: "none", border: "none", borderBottom: tab === t.id ? "2px solid #0955ff" : "2px solid transparent", cursor: "pointer", marginBottom: -2, transition: "all .15s" }}>
            <t.icon size={14} />{t.label}
          </button>
        ))}
      </div>

      {tab === "templates" && (
        <div>
          <div style={{ display: "flex", gap: 14, marginBottom: 20, flexWrap: "wrap" }}>
            <StatCard icon={FileText} label="Templates" value={String(templates.length)} color="#0955ff" d={1} />
            <StatCard icon={CheckCircle} label="Active" value={String(templates.filter(t => t.status === "active").length)} color="#5ba529" d={2} />
            <StatCard icon={BookOpen} label="Linked Courses" value={String(templates.reduce((sum, t) => sum + (t.courses?.length || 0), 0))} color="#9b5faa" d={3} />
          </div>
          {templates.length === 0 ? (
            <div style={{ textAlign: "center", padding: 60, background: "#fafafa", borderRadius: 16, border: "2px dashed #e9e9e9" }}>
              <div style={{ width: 56, height: 56, borderRadius: 14, background: "#0955ff10", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}><Award size={26} color="#0955ff" /></div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>No certificate templates yet</div>
              <div style={{ fontSize: 11, color: "#999", marginBottom: 16 }}>Upload your certificate design and configure dynamic fields</div>
              <Btn v="primary" icon={Plus} onClick={() => openBuilder(null)}>Create First Template</Btn>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {templates.map((tpl, i) => (
                <div key={tpl.id} className={`anim d${i + 1}`} style={{ background: "#fff", borderRadius: 14, padding: 20, border: "1px solid #e9e9e9", display: "flex", gap: 18 }}>
                  <div style={{ width: 140, height: 100, borderRadius: 10, background: "linear-gradient(135deg,#f8f9ff,#f0f4ff)", border: "1px solid #e9e9e9", position: "relative", overflow: "hidden", flexShrink: 0 }}>
                    <div style={{ position: "absolute", inset: 4, border: "1px solid #e9e9e930", borderRadius: 4 }} />
                    <div style={{ position: "absolute", top: "15%", left: "50%", transform: "translateX(-50)" }}>
                      <div style={{ width: 16, height: 16, borderRadius: 4, background: "#00006e", margin: "0 auto" }} />
                    </div>
                    {tpl.fields.slice(0, 3).map(f => (
                      <div key={f.id} style={{ position: "absolute", left: `${f.x}%`, top: `${f.y}%`, transform: "translateX(-50%)", width: f.fontSize > 20 ? 60 : 40, height: f.fontSize > 20 ? 6 : 3, background: f.color + "40", borderRadius: 2 }} />
                    ))}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{tpl.name}</div>
                      <Badge color={tpl.status === "active" ? "#5ba529" : "#999"}>{tpl.status === "active" ? "Active" : "Draft"}</Badge>
                    </div>
                    <div style={{ fontSize: 11, color: "#666", marginBottom: 8 }}>
                      {tpl.fields.length} dynamic fields · {tpl.courses?.length || 0} linked courses · Uploaded {tpl.uploadDate}
                    </div>
                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                      {(tpl.courses || []).map(c => (
                        <span key={c} style={{ fontSize: 9, padding: "3px 8px", borderRadius: 6, background: "#0955ff10", color: "#0955ff", fontWeight: 500 }}>{c}</span>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6, justifyContent: "center" }}>
                    <Btn v="secondary" icon={Edit3} style={{ fontSize: 10, padding: "6px 12px" }} onClick={() => openBuilder(tpl)}>Edit</Btn>
                    <Btn v="secondary" icon={Eye} style={{ fontSize: 10, padding: "6px 12px" }} onClick={() => setPreviewTemplate({ fields: tpl.fields, name: tpl.name })}>Preview</Btn>
                    <Btn v="secondary" icon={Copy} style={{ fontSize: 10, padding: "6px 12px" }}>Duplicate</Btn>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "issued" && (
        <div>
          <div style={{ display: "flex", gap: 14, marginBottom: 20, flexWrap: "wrap" }}>
            <StatCard icon={Award} label="Total Issued" value="52" color="#9b5faa" d={1} />
            <StatCard icon={CheckCircle} label="Active" value="48" color="#5ba529" d={2} />
            <StatCard icon={Clock} label="Expiring Soon" value="4" color="#e05252" d={3} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {CERTIFICATES.map((cert, i) => (
              <div key={cert.id} className={`anim d${i + 1}`} style={{ background: "#fff", borderRadius: 14, padding: 18, border: "1px solid #e9e9e9", display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 10, background: "linear-gradient(135deg,#0955ff15,#9b5faa15)", display: "flex", alignItems: "center", justifyContent: "center" }}><Award size={20} color="#0955ff" /></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{cert.course}</div>
                  <div style={{ fontSize: 10, color: "#666666", marginTop: 3 }}>{cert.learner} · Issued {cert.date} · Score: {cert.score}% · ID: {cert.credentialId}</div>
                </div>
                <Badge color="#5ba529">Verified</Badge>
                <Btn v="secondary" icon={Eye} style={{ fontSize: 10, padding: "6px 10px" }}>View</Btn>
                <Btn v="secondary" icon={Download} style={{ fontSize: 10, padding: "6px 10px" }}>PDF</Btn>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
