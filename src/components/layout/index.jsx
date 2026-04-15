import { useState, useEffect, useMemo } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import {
  BookOpen, Users, Award, BarChart3, Settings, ChevronRight, ChevronLeft,
  Play, CheckCircle, Clock, Star, Search, Bell, Plus, FileText, Trophy,
  Building2, GraduationCap, Layers, Target, TrendingUp, Eye,
  ArrowLeft, Check, X, AlertCircle, Lock, ChevronDown, Download,
  HelpCircle, Route, Calendar, UserPlus, Upload, Video, Type,
  ToggleLeft, MessageSquare, GripVertical, Trash2, Edit3, Package,
  Image, Crosshair, Copy
} from "lucide-react";
import { TENANTS, USERS, COURSES, LEARNERS, LEARNING_PATHS, QUIZ_QUESTIONS, CERTIFICATES, ENROLLMENT_DATA, TYPE_COLORS, TYPE_LABELS, STATUS_COLORS, ALERTS, CALENDAR_EVENTS, PLAYER_LESSONS } from "../../data/mockData";
import { StatCard, ProgressBar, Badge, Btn, SearchInput, FilterChips, SectionHead } from "../ui";


export const Sidebar = ({ view, setView, role, tenant, openTenantModal }) => {
  const adminNav = [
    { id:"dashboard", icon:BarChart3, label:"Dashboard" },
    { id:"courses", icon:BookOpen, label:"Courses" },
    { id:"paths", icon:Route, label:"Learning Paths" },
    { id:"learners", icon:Users, label:"Learners" },
    { id:"certificates", icon:Award, label:"Certificates" },
    { id:"settings", icon:Settings, label:"Settings" },
  ];
  const learnerNav = [
    { id:"my-learning", icon:GraduationCap, label:"My Learning" },
    { id:"my-pitches", icon:Video, label:"My Pitches" },
    { id:"my-calendar", icon:Calendar, label:"Calendar" },
    { id:"my-certs", icon:Award, label:"My Certificates" },
  ];
  const nav = role === "admin" ? adminNav : learnerNav;

  return (
    <div style={{ width:250, height:"100vh", background:"#00006e", color:"#f5f7fc", display:"flex", flexDirection:"column", flexShrink:0 }}>
      {/* Tenant */}
      <div onClick={openTenantModal} style={{ padding:"22px 18px 18px", cursor:"pointer", borderBottom:"1px solid #000090", transition:"background .2s" }}
        onMouseEnter={e=>e.currentTarget.style.background="#000090"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:38, height:38, borderRadius:9, background:tenant.color, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Inter',sans-serif", fontSize:18, color:"#fff" }}>{tenant.logo}</div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontSize:13, fontWeight:600, lineHeight:1.2, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{tenant.name}</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,.6)", marginTop:2, display:"flex", alignItems:"center", gap:3 }}>{tenant.plan} <ChevronDown size={11} /></div>
          </div>
        </div>
      </div>
      {/* Nav */}
      <nav style={{ flex:1, padding:"14px 10px", display:"flex", flexDirection:"column", gap:1 }}>
        {nav.map(item => {
          const on = view === item.id;
          return (
            <button key={item.id} onClick={()=>setView(item.id)} style={{
              display:"flex", alignItems:"center", gap:11, padding:"10px 13px", borderRadius:9,
              background:on?"rgba(255,255,255,.15)":"transparent", color:on?"#ffffff":"rgba(255,255,255,.75)",
              border:"none", cursor:"pointer", fontSize:13, fontWeight:on?600:500,
              fontFamily:"'Inter',sans-serif", transition:"all .2s", width:"100%", textAlign:"left"
            }}
            onMouseEnter={e=>{if(!on){e.currentTarget.style.background="rgba(255,255,255,.1)";e.currentTarget.style.color="#ffffff"}}}
            onMouseLeave={e=>{if(!on){e.currentTarget.style.background="transparent";e.currentTarget.style.color="rgba(255,255,255,.75)"}}}>
              <item.icon size={18} />{item.label}
            </button>
          );
        })}
      </nav>
      <div style={{ padding:"14px 10px 18px", borderTop:"1px solid #000090" }}>
        <div style={{ padding:"0 13px", display:"flex", alignItems:"center", gap:7 }}>
          <Layers size={15} color="rgba(255,255,255,.7)" />
          <span style={{ fontFamily:"'Inter',sans-serif", fontSize:15, color:"#f5f7fc" }}>RESUL LMS</span>
        </div>
      </div>
    </div>
  );
};


export const Header = ({ role, setRole, user, notifOpen, setNotifOpen }) => (
  <div style={{ height:60, background:"#fff", borderBottom:"1px solid #e9e9e9", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 28px", flexShrink:0 }}>
    <div style={{ display:"flex", alignItems:"center", gap:14 }}>
      <div style={{ display:"flex", background:"#f4f4f4", borderRadius:10, padding:3 }}>
        {["admin","learner"].map(r => (
          <button key={r} onClick={()=>setRole(r)} style={{
            padding:"5px 13px", borderRadius:8, border:"none", fontSize:11, fontWeight:600,
            fontFamily:"'Inter',sans-serif", cursor:"pointer", textTransform:"capitalize",
            background:role===r?"#00006e":"transparent", color:role===r?"#f5f7fc":"#666666", transition:"all .2s"
          }}>{r}</button>
        ))}
      </div>
      <span style={{ fontSize:10, color:"#999999", fontStyle:"italic" }}>role switcher for demo</span>
    </div>
    <div style={{ display:"flex", alignItems:"center", gap:18 }}>
      <div style={{ position:"relative" }}>
        <button onClick={()=>setNotifOpen(!notifOpen)} style={{ background:"none", border:"none", cursor:"pointer", padding:4, position:"relative" }}>
          <Bell size={17} color="#666666" />
          <div style={{ position:"absolute", top:2, right:2, width:7, height:7, borderRadius:4, background:"#e05252" }} />
        </button>
        {notifOpen && (
          <div style={{ position:"absolute", top:36, right:0, width:300, background:"#fff", border:"1px solid #e9e9e9", borderRadius:14, boxShadow:"0 8px 28px rgba(0,0,0,.1)", zIndex:200, animation:"scaleIn .2s ease-out" }}>
            <div style={{ padding:"11px 14px", borderBottom:"1px solid #e9e9e9", display:"flex", justifyContent:"space-between" }}>
              <span style={{ fontSize:12, fontWeight:700, color:"#00006e" }}>Notifications</span>
              <span style={{ fontSize:11, color:"#0955ff", cursor:"pointer" }}>Mark all read</span>
            </div>
            {ALERTS.map((a,i) => (
              <div key={i} style={{ display:"flex", gap:8, padding:"10px 14px", borderBottom:i<ALERTS.length-1?"1px solid #f4f4f4":"none" }}>
                <div style={{ width:7, height:7, borderRadius:4, background:a.dot, marginTop:4, flexShrink:0 }} />
                <div style={{ flex:1, fontSize:12, lineHeight:1.5 }} dangerouslySetInnerHTML={{ __html:a.text.replace(/^([^—]+)/,"<strong>$1</strong>") }} />
                <span style={{ fontSize:10, color:"#999999", whiteSpace:"nowrap" }}>{a.time}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:9, cursor:"pointer" }}>
        <div style={{ width:32, height:32, borderRadius:8, background:"#0955ff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:"#fff" }}>{user.avatar}</div>
        <div>
          <div style={{ fontSize:12, fontWeight:600, lineHeight:1.2 }}>{user.name}</div>
          <div style={{ fontSize:10, color:"#999999" }}>{user.role}</div>
        </div>
      </div>
    </div>
  </div>
);


export const TenantModal = ({ open, onClose, tenants, current, onSwitch }) => {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.4)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(4px)" }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:"#fff", borderRadius:20, padding:28, width:400, animation:"scaleIn .25s ease-out" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
          <div>
            <div style={{ fontFamily:"'Century Gothic','CenturyGothic','AppleGothic',sans-serif", fontSize:20, fontWeight:700 }}>Switch Organization</div>
            <div style={{ fontSize:12, color:"#666666", marginTop:3 }}>Select a tenant workspace</div>
          </div>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer" }}><X size={18} color="#666666" /></button>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
          {tenants.map(t => (
            <button key={t.id} onClick={()=>{onSwitch(t);onClose()}} style={{
              display:"flex", alignItems:"center", gap:14, padding:14, borderRadius:12, width:"100%", textAlign:"left",
              border:current.id===t.id?`2px solid ${t.color}`:"1px solid #e9e9e9", background:current.id===t.id?`${t.color}08`:"#fff",
              cursor:"pointer", fontFamily:"'Inter',sans-serif", transition:"all .2s"
            }}>
              <div style={{ width:40, height:40, borderRadius:9, background:t.color, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Inter',sans-serif", fontSize:20, color:"#fff" }}>{t.logo}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:600 }}>{t.name}</div>
                <div style={{ fontSize:11, color:"#666666", marginTop:2 }}>{t.learners.toLocaleString()} learners · {t.plan}</div>
              </div>
              {current.id===t.id && <Check size={16} color={t.color} />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};


export const InviteModal = ({ open, onClose }) => {
  if (!open) return null;
  const fieldStyle = { marginBottom:10 };
  const labelStyle = { fontSize:10, fontWeight:600, color:"#666666", marginBottom:4, display:"block", textTransform:"uppercase", letterSpacing:".3px" };
  const inputStyle = { width:"100%", padding:"8px 11px", borderRadius:8, border:"1px solid #e9e9e9", fontSize:12, fontFamily:"'Inter',sans-serif", color:"#00006e", outline:"none" };
  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.4)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(4px)" }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:"#fff", borderRadius:20, padding:28, width:440, maxHeight:"85vh", overflowY:"auto", animation:"scaleIn .25s ease-out" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
          <div style={{ fontFamily:"'Century Gothic','CenturyGothic','AppleGothic',sans-serif", fontSize:20, fontWeight:700 }}>Invite Learner</div>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer" }}><X size={18} color="#666666" /></button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, ...fieldStyle }}><div><label style={labelStyle}>First name</label><input style={inputStyle} placeholder="e.g. Arjun" /></div><div><label style={labelStyle}>Last name</label><input style={inputStyle} placeholder="e.g. Singh" /></div></div>
        <div style={fieldStyle}><label style={labelStyle}>Email</label><input style={inputStyle} placeholder="arjun@company.com" /></div>
        <div style={fieldStyle}><label style={labelStyle}>Training type</label><select style={inputStyle}><option>Employee</option><option>Client</option><option>Partner</option></select></div>
        <div style={fieldStyle}><label style={labelStyle}>Company / Tags</label><input style={inputStyle} placeholder="e.g. TCS, Sales, Onboarding" /></div>
        <div style={fieldStyle}><label style={labelStyle}>Assign to learning path</label><select style={inputStyle}><option>— None —</option><option>Employee Onboarding Path</option><option>Client Enablement Path</option><option>Partner Certification Path</option></select></div>
        <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:16 }}>
          <Btn v="secondary" onClick={onClose}>Cancel</Btn>
          <Btn v="accent" onClick={onClose} icon={UserPlus}>Send Invite</Btn>
        </div>
      </div>
    </div>
  );
};


export const ScormImportModal = ({ open, onClose }) => {
  const [step, setStep] = useState(0); // 0=upload, 1=validating, 2=preview, 3=done
  const [file, setFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [scormData, setScormData] = useState(null);

  if (!open) return null;

  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
    setStep(1);
    // Simulate validation
    setTimeout(() => {
      setScormData({
        title: f.name.replace(/\.zip$/i, "").replace(/[-_]/g, " "),
        version: "SCORM 2004 (4th Ed.)",
        scos: [
          { id: "sco1", title: "Module 1 — Introduction", type: "lesson", duration: "15m" },
          { id: "sco2", title: "Module 2 — Core Content", type: "lesson", duration: "25m" },
          { id: "sco3", title: "Module 3 — Interactive Exercise", type: "interactive", duration: "20m" },
          { id: "sco4", title: "Assessment — Final Quiz", type: "assessment", duration: "15m" },
        ],
        size: (f.size / (1024 * 1024)).toFixed(1) + " MB",
        manifest: "imsmanifest.xml detected",
        launchUrl: "index_lms.html",
      });
      setStep(2);
    }, 1800);
  };

  const reset = () => { setStep(0); setFile(null); setScormData(null); };

  const handleDrop = (e) => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer?.files?.[0]; if (f) handleFile(f); };

  const labelStyle = { fontSize:10, fontWeight:600, color:"#666666", textTransform:"uppercase", letterSpacing:".3px" };
  const scoTypeColors = { lesson: "#26ade0", interactive: "#9b5faa", assessment: "#0955ff" };

  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.4)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(4px)" }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:"#fff", borderRadius:20, padding:28, width:520, maxHeight:"85vh", overflowY:"auto", animation:"scaleIn .25s ease-out" }}>
        {/* Header */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
          <div>
            <div style={{ fontFamily:"'Century Gothic','CenturyGothic','AppleGothic',sans-serif", fontSize:20, fontWeight:700 }}>Import SCORM Package</div>
            <div style={{ fontSize:12, color:"#666666", marginTop:3 }}>
              {step === 0 && "Upload a SCORM-compliant .zip package"}
              {step === 1 && "Validating package contents..."}
              {step === 2 && "Review package details before importing"}
              {step === 3 && "Package imported successfully!"}
            </div>
          </div>
          <button onClick={()=>{reset();onClose()}} style={{ background:"none", border:"none", cursor:"pointer" }}><X size={18} color="#666666" /></button>
        </div>

        {/* Step indicators */}
        <div style={{ display:"flex", gap:4, marginBottom:22 }}>
          {["Upload","Validate","Review"].map((s,i) => (
            <div key={i} style={{ flex:1, height:3, borderRadius:2, background:step>i?"#5ba529":step===i?"#0955ff":"#e9e9e9", transition:"all .4s" }} />
          ))}
        </div>

        {/* STEP 0: Upload */}
        {step === 0 && (
          <div>
            <div
              onDragOver={e=>{e.preventDefault();setDragOver(true)}}
              onDragLeave={()=>setDragOver(false)}
              onDrop={handleDrop}
              onClick={()=>document.getElementById("scorm-file-input")?.click()}
              style={{
                border:`2px dashed ${dragOver?"#0955ff":"#e9e9e9"}`, borderRadius:14, padding:"44px 20px",
                textAlign:"center", cursor:"pointer", transition:"all .2s",
                background:dragOver?"#0955ff08":"#f4f4f4",
              }}>
              <Package size={36} color={dragOver?"#0955ff":"#999999"} style={{ margin:"0 auto 10px" }} />
              <div style={{ fontSize:14, fontWeight:600, color:"#00006e", marginBottom:4 }}>Drop your SCORM package here</div>
              <div style={{ fontSize:12, color:"#666666", marginBottom:10 }}>or click to browse files</div>
              <div style={{ fontSize:11, color:"#999999" }}>Supports SCORM 1.2 and SCORM 2004 (.zip format, max 500MB)</div>
              <input id="scorm-file-input" type="file" accept=".zip" style={{ display:"none" }} onChange={e=>handleFile(e.target.files?.[0])} />
            </div>

            <div style={{ marginTop:18, padding:"14px 16px", background:"#f4f4f4", borderRadius:10 }}>
              <div style={{ fontSize:11, fontWeight:600, color:"#00006e", marginBottom:8 }}>Package requirements</div>
              <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
                {[
                  "Must be a valid .zip archive",
                  "Must contain imsmanifest.xml at the root",
                  "SCORM 1.2 or SCORM 2004 (any edition)",
                  "Maximum file size: 500 MB",
                ].map((req,i) => (
                  <div key={i} style={{ display:"flex", alignItems:"center", gap:7, fontSize:12, color:"#666666" }}>
                    <CheckCircle size={13} color="#5ba529" />{req}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 1: Validating */}
        {step === 1 && (
          <div style={{ textAlign:"center", padding:"40px 0" }}>
            <div style={{ width:56, height:56, borderRadius:28, border:"3px solid #e9e9e9", borderTopColor:"#0955ff", margin:"0 auto 16px", animation:"spin .8s linear infinite" }} />
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
            <div style={{ fontSize:14, fontWeight:600, color:"#00006e", marginBottom:4 }}>Validating package...</div>
            <div style={{ fontSize:12, color:"#666666" }}>Checking manifest, SCOs, and content structure</div>
            <div style={{ marginTop:18, display:"flex", flexDirection:"column", gap:6, textAlign:"left", maxWidth:280, margin:"18px auto 0" }}>
              {["Extracting archive","Reading imsmanifest.xml","Validating SCO references","Checking launch URLs"].map((s,i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:8, fontSize:12, color:"#666666" }}>
                  <CheckCircle size={13} color="#5ba529" />{s}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Preview */}
        {step === 2 && scormData && (
          <div>
            {/* Validation success banner */}
            <div style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 14px", background:"#5ba52910", borderRadius:10, marginBottom:18 }}>
              <CheckCircle size={18} color="#5ba529" />
              <div>
                <div style={{ fontSize:12, fontWeight:600, color:"#5ba529" }}>Package validated successfully</div>
                <div style={{ fontSize:11, color:"#666666" }}>{scormData.manifest} · {scormData.version}</div>
              </div>
            </div>

            {/* Package info */}
            <div style={{ marginBottom:16 }}>
              <label style={labelStyle}>Package Title</label>
              <input defaultValue={scormData.title} style={{ width:"100%", padding:"9px 12px", borderRadius:9, border:"1px solid #e9e9e9", fontSize:13, fontFamily:"'Inter',sans-serif", color:"#00006e", outline:"none", marginTop:4 }} />
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
              <div>
                <div style={labelStyle}>SCORM Version</div>
                <div style={{ fontSize:13, fontWeight:500, marginTop:4 }}>{scormData.version}</div>
              </div>
              <div>
                <div style={labelStyle}>File Size</div>
                <div style={{ fontSize:13, fontWeight:500, marginTop:4 }}>{scormData.size}</div>
              </div>
              <div>
                <div style={labelStyle}>Launch URL</div>
                <div style={{ fontSize:12, fontWeight:500, marginTop:4, color:"#0955ff" }}>{scormData.launchUrl}</div>
              </div>
              <div>
                <div style={labelStyle}>Content Objects</div>
                <div style={{ fontSize:13, fontWeight:500, marginTop:4 }}>{scormData.scos.length} SCOs</div>
              </div>
            </div>

            {/* SCO list */}
            <div style={{ marginBottom:16 }}>
              <div style={{ ...labelStyle, marginBottom:8 }}>Shareable Content Objects (SCOs)</div>
              <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
                {scormData.scos.map((sco, i) => (
                  <div key={sco.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px", borderRadius:9, background:"#f4f4f4", border:"1px solid #e9e9e9" }}>
                    <div style={{ width:24, height:24, borderRadius:6, background:`${scoTypeColors[sco.type]}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:700, color:scoTypeColors[sco.type] }}>{i+1}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:12, fontWeight:500 }}>{sco.title}</div>
                      <div style={{ fontSize:10, color:"#666666", marginTop:1 }}>{sco.duration}</div>
                    </div>
                    <Badge color={scoTypeColors[sco.type]}>{sco.type}</Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Assignment */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
              <div>
                <label style={labelStyle}>Training Type</label>
                <select style={{ width:"100%", padding:"9px 12px", borderRadius:9, border:"1px solid #e9e9e9", fontSize:12, fontFamily:"'Inter',sans-serif", color:"#00006e", outline:"none", marginTop:4 }}>
                  <option>Employee</option><option>Client</option><option>Partner</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Category</label>
                <select style={{ width:"100%", padding:"9px 12px", borderRadius:9, border:"1px solid #e9e9e9", fontSize:12, fontFamily:"'Inter',sans-serif", color:"#00006e", outline:"none", marginTop:4 }}>
                  <option>Intro</option><option>Product</option><option>Data</option><option>Channels</option><option>Campaigns</option><option>Analytics</option><option>Certification</option><option>Support</option><option>Technical</option>
                </select>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:20 }}>
              <Btn v="secondary" onClick={()=>{reset()}}>Cancel</Btn>
              <Btn v="accent" icon={Package} onClick={()=>setStep(3)}>Import Package</Btn>
            </div>
          </div>
        )}

        {/* STEP 3: Success */}
        {step === 3 && (
          <div style={{ textAlign:"center", padding:"30px 0" }}>
            <div style={{ width:56, height:56, borderRadius:28, background:"#5ba52915", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
              <CheckCircle size={28} color="#5ba529" />
            </div>
            <div style={{ fontSize:16, fontWeight:700, color:"#00006e", marginBottom:4 }}>SCORM Package Imported!</div>
            <div style={{ fontSize:13, color:"#666666", marginBottom:6 }}>{scormData?.title || "Package"} has been added as a draft course.</div>
            <div style={{ fontSize:12, color:"#999999", marginBottom:24 }}>4 SCOs detected · Ready for review and publishing</div>
            <div style={{ display:"flex", gap:8, justifyContent:"center" }}>
              <Btn v="secondary" onClick={()=>{reset();onClose()}}>Close</Btn>
              <Btn v="accent" icon={Eye} onClick={()=>{reset();onClose()}}>View Course</Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};