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
import { StatCard, ProgressBar, Badge, Btn, SearchInput, FilterChips, SectionHead } from "../../components/ui";
import { Sidebar, Header, TenantModal, InviteModal, ScormImportModal } from "../../components/layout";
import { CourseDetail, CoursePlayer, QuizEngine } from "../shared";


export const MyPitches = () => {
  const [showUpload, setShowUpload] = useState(false);
  return (
    <div className="anim">
      <SectionHead title="My Pitches" sub="Upload video pitches for review">
        <Btn v="accent" icon={Upload} onClick={()=>setShowUpload(!showUpload)}>Upload New Pitch</Btn>
      </SectionHead>

      {/* Upload form */}
      {showUpload && (
        <div className="anim" style={{ background:"#fff", borderRadius:16, padding:24, border:"1px solid #e9e9e9", marginBottom:20 }}>
          <div style={{ fontSize:14, fontWeight:600, marginBottom:14 }}>New Pitch Submission</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:14 }}>
            <div>
              <label style={{ fontSize:10, fontWeight:600, color:"#666666", marginBottom:5, display:"block", textTransform:"uppercase", letterSpacing:".3px" }}>Pitch Title</label>
              <input style={{ width:"100%", padding:"10px 13px", borderRadius:9, border:"1px solid #e9e9e9", fontSize:13, fontFamily:"'Inter',sans-serif", color:"#00006e", outline:"none" }} placeholder="e.g. Q2 Sales Pitch" />
            </div>
            <div>
              <label style={{ fontSize:10, fontWeight:600, color:"#666666", marginBottom:5, display:"block", textTransform:"uppercase", letterSpacing:".3px" }}>Related Course</label>
              <select style={{ width:"100%", padding:"10px 13px", borderRadius:9, border:"1px solid #e9e9e9", fontSize:13, fontFamily:"'Inter',sans-serif", color:"#00006e", outline:"none" }}>
                <option>Customer Handling</option><option>Workplace Safety</option><option>Product Onboarding</option>
              </select>
            </div>
          </div>
          <div style={{ marginBottom:14 }}>
            <label style={{ fontSize:10, fontWeight:600, color:"#666666", marginBottom:5, display:"block", textTransform:"uppercase", letterSpacing:".3px" }}>Video File</label>
            <div style={{ border:"2px dashed #e9e9e9", borderRadius:12, padding:28, textAlign:"center", cursor:"pointer", transition:"border-color .2s" }}
              onMouseEnter={e=>e.currentTarget.style.borderColor="#0955ff"} onMouseLeave={e=>e.currentTarget.style.borderColor="#e9e9e9"}>
              <Video size={28} color="#999999" style={{ margin:"0 auto 8px" }} />
              <div style={{ fontSize:13, fontWeight:500, color:"#00006e" }}>Drag & drop your video or click to browse</div>
              <div style={{ fontSize:11, color:"#999999", marginTop:4 }}>MP4, MOV, WebM · Max 500MB · Max 10 minutes</div>
            </div>
          </div>
          <div style={{ marginBottom:16 }}>
            <label style={{ fontSize:10, fontWeight:600, color:"#666666", marginBottom:5, display:"block", textTransform:"uppercase", letterSpacing:".3px" }}>Notes for Reviewer (Optional)</label>
            <textarea style={{ width:"100%", padding:"10px 13px", borderRadius:9, border:"1px solid #e9e9e9", fontSize:12, fontFamily:"'Inter',sans-serif", color:"#00006e", outline:"none", height:70, resize:"vertical" }} placeholder="Any context you'd like to share..." />
          </div>
          <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
            <Btn v="secondary" onClick={()=>setShowUpload(false)}>Cancel</Btn>
            <Btn v="accent" icon={Upload} onClick={()=>setShowUpload(false)}>Submit Pitch</Btn>
          </div>
        </div>
      )}

      {/* Previous pitches */}
      <div style={{ fontSize:13, fontWeight:600, marginBottom:12 }}>Your Submissions</div>
      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {[
          { title:"Product Demo Pitch", course:"Customer Handling", date:"18 Mar 2026", duration:"2:34", status:"pending" },
          { title:"Safety Walkthrough", course:"Workplace Safety", date:"10 Mar 2026", duration:"3:45", status:"reviewed", score:88, feedback:"Great energy and clear structure. Focus on slowing down during the key takeaways section. Overall very strong!" },
        ].map((p,i) => (
          <div key={i} className={`anim d${i+1}`} style={{ background:"#fff", borderRadius:14, border:"1px solid #e9e9e9", overflow:"hidden" }}>
            <div style={{ display:"flex", alignItems:"center", gap:14, padding:16 }}>
              <div style={{ width:52, height:52, borderRadius:10, background:"#00006e", display:"flex", alignItems:"center", justifyContent:"center", position:"relative", flexShrink:0 }}>
                <Play size={18} color="#0955ff" />
                <div style={{ position:"absolute", bottom:3, right:3, fontSize:8, fontWeight:600, color:"#f5f7fc", background:"rgba(0,0,0,.5)", padding:"1px 4px", borderRadius:3 }}>{p.duration}</div>
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:14, fontWeight:600 }}>{p.title}</div>
                <div style={{ fontSize:11, color:"#666666", marginTop:2 }}>{p.course} · Submitted {p.date}</div>
              </div>
              {p.status==="pending" ? (
                <div style={{ display:"flex", alignItems:"center", gap:6 }}><Clock size={14} color="#0955ff" /><Badge color="#0955ff">Awaiting Review</Badge></div>
              ) : (
                <div style={{ display:"flex", alignItems:"center", gap:6 }}><CheckCircle size={14} color="#5ba529" /><Badge color="#5ba529">Score: {p.score}%</Badge></div>
              )}
            </div>
            {p.status==="reviewed" && p.feedback && (
              <div style={{ padding:"12px 16px", borderTop:"1px solid #e9e9e9", background:"#f4f4f4" }}>
                <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:6 }}>
                  <MessageSquare size={13} color="#666666" />
                  <span style={{ fontSize:11, fontWeight:600, color:"#666666" }}>Instructor Feedback</span>
                </div>
                <p style={{ fontSize:12, color:"#5A5650", lineHeight:1.6 }}>{p.feedback}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};


export const MyLearning = ({ startQuiz }) => {
  const path = LEARNING_PATHS[0]; // Employee Onboarding
  return (
    <div className="anim">
      {/* Welcome banner */}
      <div style={{ background:"#00006e", borderRadius:16, padding:"20px 26px", color:"#f5f7fc", display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
        <div>
          <div style={{ fontFamily:"'Century Gothic','CenturyGothic','AppleGothic',sans-serif", fontSize:20, fontWeight:700, marginBottom:3 }}>Good morning, Arjun! 👋</div>
          <div style={{ fontSize:12, opacity:.6, marginBottom:10 }}>88% through your Onboarding Path — keep it up!</div>
          <Btn v="accent" icon={Play} style={{ fontSize:11, padding:"7px 14px" }}>Resume Module 3 →</Btn>
        </div>
        <div style={{ background:"rgba(255,255,255,.1)", borderRadius:10, padding:"12px 18px", textAlign:"center" }}>
          <div style={{ fontSize:22, fontWeight:800 }}>🔥 7</div>
          <div style={{ fontSize:10, opacity:.55, marginTop:2 }}>Day streak</div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"flex", gap:14, marginBottom:20, flexWrap:"wrap" }}>
        <StatCard icon={Target} label="Progress" value="88%" color="#0955ff" d={1} />
        <StatCard icon={BookOpen} label="Lessons Done" value="19/24" color="#26ade0" d={2} />
        <StatCard icon={HelpCircle} label="Avg Quiz Score" value="85%" color="#9b5faa" d={3} />
        <StatCard icon={Award} label="Certificates" value="2 🏆" color="#5ba529" d={4} />
      </div>

      {/* Learning path */}
      <div style={{ fontSize:14, fontWeight:600, marginBottom:12 }}>My Learning Path</div>
      <div style={{ background:"#fff", borderRadius:16, border:"1px solid #e9e9e9", overflow:"hidden" }}>
        <div style={{ padding:"10px 18px", borderBottom:"1px solid #e9e9e9", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontSize:11, color:"#666666" }}>Path progress — 2 of 5 completed</span>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}><div style={{ width:100 }}><ProgressBar pct={60} color="#26ade0" /></div><span style={{ fontSize:11, color:"#666666" }}>60%</span></div>
        </div>
        {[
          { emoji:"🏢", name:"Module 1 — Welcome & Culture", sub:"4 lessons · 2 quizzes · Score: 92%", status:"done" },
          { emoji:"🛡️", name:"Module 2 — Workplace Safety", sub:"6 lessons · 3 quizzes · Score: 88%", status:"done" },
          { emoji:"⚖️", name:"Module 3 — Compliance & Ethics", sub:"Lesson 4 in progress", status:"active", due:"Due 24 Mar", pct:60 },
          { emoji:"🤝", name:"Module 4 — Customer Handling", sub:"Unlocks after Module 3", status:"locked" },
          { emoji:"📦", name:"Module 5 — Product Knowledge", sub:"", status:"locked" },
        ].map((m,i) => (
          <div key={i} style={{
            display:"flex", alignItems:"center", gap:12, padding:"12px 18px",
            borderBottom:i<4?"1px solid #f4f4f4":"none",
            background:m.status==="active"?"#0955ff08":"transparent",
            opacity:m.status==="locked"?.5:1, cursor:m.status==="locked"?"default":"pointer",
            transition:"background .15s"
          }}
          onMouseEnter={e=>{if(m.status!=="locked")e.currentTarget.style.background=m.status==="active"?"#0955ff12":"#f0f8ff"}}
          onMouseLeave={e=>e.currentTarget.style.background=m.status==="active"?"#0955ff08":"transparent"}>
            <div style={{
              width:28, height:28, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:10, fontWeight:700,
              background:m.status==="done"?"#00006e":m.status==="active"?"#0955ff":"#e9e9e9",
              color:m.status==="locked"?"#666666":"#fff"
            }}>
              {m.status==="done"?"✓":i+1}
            </div>
            <div style={{ fontSize:18 }}>{m.emoji}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:600 }}>
                {m.name}
                {m.due && <span style={{ fontSize:10, padding:"2px 7px", borderRadius:5, border:"1px solid #0955ff", color:"#0955ff", marginLeft:8, fontWeight:500 }}>{m.due}</span>}
              </div>
              <div style={{ fontSize:11, color:"#666666", marginTop:2 }}>{m.sub}</div>
              {m.pct !== undefined && <div style={{ marginTop:6 }}><ProgressBar pct={m.pct} color="#26ade0" /></div>}
            </div>
            {m.status==="done" && <Badge color="#5ba529">Complete</Badge>}
            {m.status==="active" && <Btn v="accent" style={{ fontSize:11, padding:"5px 12px" }} onClick={startQuiz}>Continue →</Btn>}
            {m.status==="locked" && <Badge color="#999999">🔒</Badge>}
          </div>
        ))}
      </div>
    </div>
  );
};


export const MyCalendar = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const eventDays = CALENDAR_EVENTS.map(e=>e.day);
  const daysInMonth = 31;
  const startDay = 0; // March 2026 starts Sunday
  const prevDays = [23,24,25,26,27,28]; // Feb fill

  return (
    <div className="anim">
      <SectionHead title="My Schedule" sub="March 2026" />
      <div style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:20 }}>
        {/* Calendar */}
        <div style={{ background:"#fff", borderRadius:16, padding:20, border:"1px solid #e9e9e9" }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:2 }}>
            {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d=>(
              <div key={d} style={{ textAlign:"center", fontSize:10, fontWeight:600, color:"#666666", padding:6 }}>{d}</div>
            ))}
            {prevDays.map(d=>(
              <div key={`p${d}`} style={{ height:38, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, color:"#d1d3dc", borderRadius:6 }}>{d}</div>
            ))}
            {Array.from({length:daysInMonth},(_,i)=>i+1).map(d => {
              const isToday = d===21;
              const hasEvent = eventDays.includes(d);
              const ev = CALENDAR_EVENTS.find(e=>e.day===d);
              return (
                <div key={d} onClick={()=>{if(ev)setSelectedEvent(ev)}}
                  style={{
                    height:38, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, borderRadius:6,
                    background:isToday?"#00006e":"transparent", color:isToday?"#f5f7fc":"#00006e",
                    cursor:hasEvent?"pointer":"default", position:"relative", fontWeight:isToday?700:400, transition:"background .15s"
                  }}
                  onMouseEnter={e=>{if(hasEvent&&!isToday)e.currentTarget.style.background="#f4f4f4"}}
                  onMouseLeave={e=>{if(!isToday)e.currentTarget.style.background="transparent"}}>
                  {d}
                  {hasEvent && <div style={{ position:"absolute", bottom:4, width:4, height:4, borderRadius:2, background:isToday?"#f5f7fc":"#0955ff" }} />}
                </div>
              );
            })}
          </div>
          {/* Event detail */}
          {selectedEvent && (
            <div style={{ marginTop:16, padding:16, borderRadius:12, background:"#f4f4f4", animation:"fadeIn .2s ease-out" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                <div style={{ fontSize:13, fontWeight:600, color:"#00006e" }}>{selectedEvent.title}</div>
                <button onClick={()=>setSelectedEvent(null)} style={{ background:"none", border:"none", cursor:"pointer" }}><X size={14} color="#666666" /></button>
              </div>
              <div style={{ fontSize:12, color:"#666666", lineHeight:1.6 }}>{selectedEvent.desc}</div>
            </div>
          )}
        </div>

        {/* Upcoming deadlines */}
        <div>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:12 }}>Upcoming Deadlines</div>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {[
              { emoji:"⚖️", title:"Module 3 — Final Exam", sub:"Due 24 Mar 2026", color:"#e05252", badge:"3 days", badgeColor:"#0955ff" },
              { emoji:"🎓", title:"Live Session — TCS Cohort A", sub:"Today · 10:00 AM · Zoom", color:"#26ade0", badge:"Today", badgeColor:"#26ade0" },
              { emoji:"🏆", title:"Certificate Ceremony", sub:"28 Mar (if Module 3 passed)", color:"#5ba529", badge:"Upcoming", badgeColor:"#5ba529" },
            ].map((d,i) => (
              <div key={i} className={`anim d${i+1}`} style={{
                display:"flex", alignItems:"center", gap:11, padding:"12px 14px", background:"#fff",
                border:"1px solid #e9e9e9", borderLeft:`3px solid ${d.color}`, borderRadius:"0 12px 12px 0"
              }}>
                <div style={{ fontSize:18 }}>{d.emoji}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:12, fontWeight:600 }}>{d.title}</div>
                  <div style={{ fontSize:10, color:"#666666", marginTop:2 }}>{d.sub}</div>
                </div>
                <Badge color={d.badgeColor}>{d.badge}</Badge>
              </div>
            ))}
          </div>

          {/* Course schedule */}
          <div style={{ marginTop:20, background:"#fff", borderRadius:14, padding:16, border:"1px solid #e9e9e9" }}>
            <div style={{ fontSize:10, fontWeight:600, color:"#666666", textTransform:"uppercase", letterSpacing:".3px", marginBottom:10 }}>Active — Employee Onboarding Path</div>
            {[{l:"Start date",v:"01 Mar 2026"},{l:"Expected end",v:"30 Apr 2026"},{l:"Progress",v:"88%"}].map(r=>(
              <div key={r.l} style={{ display:"flex", justifyContent:"space-between", fontSize:12, padding:"5px 0", borderBottom:"1px solid #f4f4f4" }}>
                <span style={{ color:"#666666" }}>{r.l}</span><span style={{ fontWeight:600 }}>{r.v}</span>
              </div>
            ))}
            <div style={{ marginTop:8 }}><ProgressBar pct={88} color="#26ade0" h={5} /></div>
          </div>
        </div>
      </div>
    </div>
  );
};


export const MyCerts = () => (
  <div className="anim">
    <SectionHead title="My Certificates" sub="View and download your earned credentials" />
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
      {[
        { name:"Welcome & Culture", date:"Issued 10 Mar 2026", status:"Delivered", score:"92%" },
        { name:"Workplace Safety", date:"Pending exam pass", status:"Pending", score:"—" },
      ].map((c,i) => (
        <div key={i} className={`anim d${i+1}`} style={{ background:"#fff", border:c.status==="Delivered"?"2px solid #00006e":"2px dashed #e9e9e9", borderRadius:16, padding:24, textAlign:"center", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:0, left:0, right:0, height:4, background:"linear-gradient(90deg,#0955ff,#9b5faa,#0955ff)" }} />
          <div style={{ fontSize:36, margin:"10px 0 8px" }}>{c.status==="Delivered"?"🏆":"🔒"}</div>
          <div style={{ fontSize:15, fontWeight:600 }}>{c.name}</div>
          <div style={{ fontSize:12, color:"#666666", margin:"4px 0 6px" }}>{c.date}{c.score!=="—"?` · Score: ${c.score}`:""}</div>
          <Badge color={c.status==="Delivered"?"#5ba529":"#0955ff"}>{c.status}</Badge>
          {c.status==="Delivered" && <div style={{ marginTop:12 }}><Btn v="secondary" icon={Download} style={{ fontSize:11, padding:"6px 12px" }}>Download PDF</Btn></div>}
        </div>
      ))}
    </div>
  </div>
);