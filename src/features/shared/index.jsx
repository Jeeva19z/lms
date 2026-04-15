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


export const CourseDetail = ({ course, setView, startQuiz, setCoursePlayer }) => {
  if (!course) return null;
  const modules = [
    { n:"Introduction & Overview", type:"video", dur:"30m", done:true },
    { n:"Core Concepts", type:"text", dur:"45m", done:true },
    { n:"Case Studies", type:"video", dur:"1h", done:true },
    { n:"Practical Application", type:"video", dur:"1h 15m", done:false },
    { n:"Knowledge Check", type:"quiz", dur:"20m", done:false },
    { n:"Final Assessment", type:"quiz", dur:"45m", done:false, locked:true },
  ].slice(0, course.modules);

  return (
    <div className="anim">
      <button onClick={()=>setView("courses")} style={{ display:"flex", alignItems:"center", gap:5, background:"none", border:"none", cursor:"pointer", fontSize:12, color:"#666666", fontFamily:"'Inter',sans-serif", marginBottom:16 }}>
        <ArrowLeft size={15} /> Back to Courses
      </button>
      <div style={{ display:"flex", gap:22 }}>
        <div style={{ flex:2 }}>
          <div style={{ height:160, borderRadius:16, background:`linear-gradient(135deg,${TYPE_COLORS[course.type]}35,#f4f4f4)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:56, marginBottom:18 }}>{course.thumbnail}</div>
          <Badge color={TYPE_COLORS[course.type]}>{TYPE_LABELS[course.type]}</Badge>
          <h1 style={{ fontFamily:"'Century Gothic','CenturyGothic','AppleGothic',sans-serif", fontSize:24, fontWeight:700, marginTop:8, marginBottom:6 }}>{course.title}</h1>
          <p style={{ fontSize:13, color:"#666666", lineHeight:1.6, marginBottom:20 }}>{course.desc}</p>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:12 }}>Modules</div>
          <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
            {modules.map((m,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", borderRadius:11, background:m.done?"#f4f4f4":"#fff", border:"1px solid #e9e9e9", opacity:m.locked?.5:1, cursor:m.locked?"not-allowed":"pointer", transition:"border-color .2s" }}
                onMouseEnter={e=>{if(!m.locked)e.currentTarget.style.borderColor="#0955ff"}} onMouseLeave={e=>e.currentTarget.style.borderColor="#e9e9e9"}
                onClick={()=>{if(m.type==="quiz"&&!m.locked)startQuiz()}}>
                <div style={{ width:32, height:32, borderRadius:7, display:"flex", alignItems:"center", justifyContent:"center", background:m.done?"#5ba52918":m.locked?"#e9e9e9":"#0955ff18" }}>
                  {m.done ? <CheckCircle size={16} color="#5ba529" /> : m.locked ? <Lock size={14} color="#999999" /> : m.type==="quiz" ? <HelpCircle size={14} color="#0955ff" /> : m.type==="video" ? <Play size={14} color="#0955ff" /> : <FileText size={14} color="#0955ff" />}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:500 }}>{m.n}</div>
                  <div style={{ fontSize:11, color:"#666666", marginTop:2, display:"flex", alignItems:"center", gap:6 }}><Badge color={m.type==="video"?"#26ade0":m.type==="quiz"?"#9b5faa":"#0955ff"}>{m.type}</Badge>{m.dur}</div>
                </div>
                {m.done && <span style={{ fontSize:10, color:"#5ba529", fontWeight:600 }}>Completed</span>}
              </div>
            ))}
          </div>
        </div>
        {/* Sidebar */}
        <div style={{ width:260 }}>
          <div style={{ background:"#fff", borderRadius:16, padding:22, border:"1px solid #e9e9e9", position:"sticky", top:20 }}>
            <Btn v="accent" icon={Play} onClick={() => setCoursePlayer?.(true)} style={{ width:"100%", justifyContent:"center", marginBottom:18 }}>Start Course</Btn>
            {[{i:Clock,l:"Duration",v:course.duration},{i:Layers,l:"Modules",v:course.modules},{i:Users,l:"Enrolled",v:course.enrolled},{i:Star,l:"Rating",v:`${course.rating}/5.0`},{i:Award,l:"Certificate",v:"Included"}].map(({i:Icon,l,v})=>(
              <div key={l} style={{ display:"flex", justifyContent:"space-between", fontSize:12, padding:"8px 0", borderBottom:"1px solid #f4f4f4" }}>
                <span style={{ display:"flex", alignItems:"center", gap:7, color:"#666666" }}><Icon size={14} />{l}</span>
                <span style={{ fontWeight:600 }}>{v}</span>
              </div>
            ))}
            <div style={{ marginTop:16, padding:"12px 14px", borderRadius:10, background:"#f4f4f4" }}>
              <div style={{ fontSize:11, fontWeight:600 }}>Instructor</div>
              <div style={{ fontSize:13, fontWeight:600, marginTop:3 }}>{course.instructor}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export const CoursePlayer = ({ onClose, lessonData, startModuleIdx = 0 }) => {
  const data = lessonData || PLAYER_LESSONS;
  const [activeModuleIdx, setActiveModuleIdx] = useState(startModuleIdx);
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");
  const [lessonCompleted, setLessonCompleted] = useState({});
  const [notes, setNotes] = useState("");

  const currentModule = data[activeModuleIdx] || data[0];
  const currentLesson = currentModule?.lessons?.[activeLessonIdx] || currentModule?.lessons?.[0];
  if (!currentModule || !currentLesson) return <div style={{ position:"fixed", inset:0, zIndex:900, background:"#fff", display:"flex", alignItems:"center", justifyContent:"center" }}><div style={{ textAlign:"center" }}><div style={{ fontSize:16, fontWeight:600, marginBottom:8 }}>No content to preview</div><div style={{ fontSize:13, color:"#666" }}>Add lessons to your modules first.</div><button onClick={onClose} style={{ marginTop:16, padding:"8px 20px", borderRadius:8, background:"#00006e", color:"#fff", border:"none", cursor:"pointer", fontSize:12, fontWeight:600 }}>Go Back</button></div></div>;

  const totalLessons = data.reduce((sum, m) => sum + m.lessons.length, 0);
  const completedLessons = Object.values(lessonCompleted).filter(Boolean).length;
  const overallProgress = Math.round((completedLessons / totalLessons) * 100);

  const getGlobalLessonIndex = (modIdx, lesIdx) => {
    let idx = 0;
    for (let i = 0; i < modIdx; i++) {
      idx += data[i].lessons.length;
    }
    return idx + lesIdx + 1;
  };

  const handlePrevious = () => {
    if (activeLessonIdx > 0) {
      setActiveLessonIdx(activeLessonIdx - 1);
    } else if (activeModuleIdx > 0) {
      const prevModule = data[activeModuleIdx - 1];
      setActiveModuleIdx(activeModuleIdx - 1);
      setActiveLessonIdx(prevModule.lessons.length - 1);
    }
  };

  const handleNext = () => {
    if (activeLessonIdx < currentModule.lessons.length - 1) {
      setActiveLessonIdx(activeLessonIdx + 1);
    } else if (activeModuleIdx < data.length - 1) {
      setActiveModuleIdx(activeModuleIdx + 1);
      setActiveLessonIdx(0);
    }
  };

  const markAsComplete = () => {
    const key = `${activeModuleIdx}-${activeLessonIdx}`;
    setLessonCompleted(prev => ({...prev, [key]: !prev[key]}));
  };

  const navigateToLesson = (modIdx, lesIdx) => {
    setActiveModuleIdx(modIdx);
    setActiveLessonIdx(lesIdx);
  };

  return (
    <div style={{ position:"fixed", inset:0, zIndex:900, background:"#fff", display:"flex", fontFamily:"'Inter',sans-serif" }}>
      {/* Sidebar */}
      <div style={{ width:280, background:"#00006e", color:"#fff", display:"flex", flexDirection:"column", overflow:"hidden", borderRight:"1px solid #1a1a4a" }}>
        <div style={{ padding:18 }}>
          <div style={{ fontSize:15, fontWeight:700, marginBottom:16 }}>RESUL Platform Course</div>
          <div style={{ fontSize:10, fontWeight:600, textTransform:"uppercase", letterSpacing:".3px", color:"#aaaacc", marginBottom:8 }}>Progress</div>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ flex:1, height:5, background:"#1a1a4a", borderRadius:3, overflow:"hidden" }}>
              <div style={{ height:"100%", background:"#5ba529", width:`${overallProgress}%`, transition:"width .3s" }} />
            </div>
            <div style={{ fontSize:11, fontWeight:700 }}>{overallProgress}%</div>
          </div>
        </div>
        <div style={{ flex:1, overflowY:"auto", paddingBottom:16 }}>
          {data.map((mod, mi) => (
            <div key={mod.moduleId}>
              <div style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:".3px", padding:"12px 18px 6px", color:"#aaaacc" }}>{mod.moduleName}</div>
              {mod.lessons.map((lesson, li) => {
                const isActive = activeModuleIdx === mi && activeLessonIdx === li;
                const isCompleted = lessonCompleted[`${mi}-${li}`];
                const lessonIcon = lesson.type === "video" ? <Play size={13} /> : lesson.type === "text" ? <FileText size={13} /> : <HelpCircle size={13} />;
                return (
                  <div
                    key={lesson.id}
                    onClick={() => navigateToLesson(mi, li)}
                    style={{
                      padding:"10px 18px", fontSize:12, cursor:"pointer", background:isActive?"#1a1a4a":"transparent",
                      borderLeft:isActive?"3px solid #5ba529":"3px solid transparent", transition:"all .2s",
                      display:"flex", alignItems:"center", gap:8
                    }}
                  >
                    <div style={{ flex:1, display:"flex", alignItems:"center", gap:8 }}>
                      {lessonIcon}
                      <div style={{ flex:1 }}>
                        <div>{lesson.title}</div>
                        {lesson.duration && <div style={{ fontSize:10, color:"#aaaacc" }}>{lesson.duration}</div>}
                      </div>
                    </div>
                    {isCompleted && <CheckCircle size={13} color="#5ba529" />}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", background:"#fff" }}>
        {/* Top Bar */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"16px 28px", borderBottom:"1px solid #e9e9e9", background:"#fff" }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:5, color:"#666666", fontSize:12, fontFamily:"'Inter',sans-serif" }}>
              <ArrowLeft size={16} /> Back
            </button>
            <div style={{ width:1, height:20, background:"#e9e9e9" }} />
            <div style={{ fontSize:14, fontWeight:600, color:"#00006e" }}>{currentLesson.title}</div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <button onClick={markAsComplete} style={{ padding:"8px 14px", borderRadius:8, border:"1px solid #e9e9e9", background:lessonCompleted[`${activeModuleIdx}-${activeLessonIdx}`]?"#5ba52918":"#fff", color:lessonCompleted[`${activeModuleIdx}-${activeLessonIdx}`]?"#5ba529":"#666666", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"'Inter',sans-serif", display:"flex", alignItems:"center", gap:6 }}>
              {lessonCompleted[`${activeModuleIdx}-${activeLessonIdx}`] ? <><CheckCircle size={14} /> Completed</> : <>Mark as Complete</>}
            </button>
            <div style={{ fontSize:12, color:"#666666", fontWeight:600 }}>{getGlobalLessonIndex(activeModuleIdx, activeLessonIdx)} of {totalLessons}</div>
          </div>
        </div>

        {/* Content Area */}
        <div style={{ flex:1, overflowY:"auto", padding:28, display:"flex", flexDirection:"column" }}>
          {/* Video Lesson */}
          {currentLesson.type === "video" && (
            <div style={{ marginBottom:28 }}>
              <div style={{ background:"#2a2a2a", borderRadius:12, aspectRatio:"16/9", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:16, position:"relative", overflow:"hidden" }}>
                <Play size={64} color="#fff" opacity={0.6} style={{ cursor:"pointer" }} />
                <div style={{ position:"absolute", bottom:12, right:12, fontSize:12, fontWeight:600, color:"#fff", background:"rgba(0,0,0,.5)", padding:"4px 8px", borderRadius:4 }}>12:34 / {currentLesson.videoDuration||"—"}</div>
                <div style={{ position:"absolute", bottom:0, left:0, right:0, height:3, background:"#e9e9e9" }}>
                  <div style={{ height:"100%", background:"#0955ff", width:"35%" }} />
                </div>
              </div>
            </div>
          )}

          {/* Text Lesson */}
          {currentLesson.type === "text" && (
            <div style={{ marginBottom:28, fontSize:14, lineHeight:1.7, color:"#333333", maxWidth:800 }}>
              {(currentLesson.textContent||"").split("\n\n").map((para, i) => (
                <p key={i} style={{ marginBottom:14 }}>
                  {para.split("\n").map((line, j) => (
                    <span key={j} style={{ display:"block" }}>{line}</span>
                  ))}
                </p>
              ))}
            </div>
          )}

          {/* Quiz Lesson */}
          {currentLesson.type === "quiz" && (
            <div style={{ background:"#f4f4f4", borderRadius:12, padding:24, maxWidth:800 }}>
              <div style={{ fontSize:16, fontWeight:600, marginBottom:16, color:"#00006e" }}>Knowledge Check</div>
              <div style={{ fontSize:14, lineHeight:1.6, color:"#666666" }}>
                This quiz will test your understanding of the module. You must score 70% to complete the module.
              </div>
            </div>
          )}

          {/* Tabs */}
          <div style={{ marginTop:"auto", paddingTop:20, borderTop:"1px solid #e9e9e9" }}>
            <div style={{ display:"flex", gap:0, marginBottom:20, borderBottom:"2px solid #e9e9e9" }}>
              {["overview", "transcript", "resources", "notes"].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding:"12px 20px", fontSize:13, fontWeight:activeTab===tab?600:400, color:activeTab===tab?"#0955ff":"#666666",
                    background:"none", border:"none", cursor:"pointer", borderBottom:activeTab===tab?"2px solid #0955ff":"none", marginBottom:"-2px"
                  }}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div style={{ maxHeight:300, overflowY:"auto", paddingRight:12 }}>
              {activeTab === "overview" && (
                <div style={{ fontSize:13, lineHeight:1.6, color:"#666666" }}>
                  <div style={{ marginBottom:12 }}>
                    <div style={{ fontWeight:600, color:"#00006e", marginBottom:6 }}>Lesson Description</div>
                    <p>{currentLesson.description}</p>
                  </div>
                  {(currentLesson.keyPoints||currentLesson.takeaways||[]).length > 0 && (
                    <div>
                      <div style={{ fontWeight:600, color:"#00006e", marginBottom:6 }}>Key Takeaways</div>
                      <ul style={{ paddingLeft:20 }}>
                        {(currentLesson.keyPoints||currentLesson.takeaways||[]).map((ta, i) => (
                          <li key={i} style={{ marginBottom:4 }}>{ta}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {currentLesson.readingTime && (
                    <div style={{ marginTop:12, fontSize:12, color:"#999999" }}>Estimated time: {currentLesson.readingTime}</div>
                  )}
                </div>
              )}

              {activeTab === "transcript" && currentLesson.transcript && (
                <div style={{ fontSize:13, lineHeight:1.7, color:"#666666" }}>
                  {currentLesson.transcript}
                </div>
              )}

              {activeTab === "resources" && currentLesson.resources && (
                <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                  {currentLesson.resources.map((res, i) => (
                    <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:10, background:"#f9f9f9", borderRadius:8 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <FileText size={14} color="#0955ff" />
                        <div>
                          <div style={{ fontSize:12, fontWeight:600, color:"#00006e" }}>{res.name}</div>
                          <div style={{ fontSize:10, color:"#999999" }}>{(res.type||"").toUpperCase()}</div>
                        </div>
                      </div>
                      <button style={{ padding:"6px 12px", borderRadius:6, background:"#0955ff", color:"#fff", border:"none", cursor:"pointer", fontSize:11, fontWeight:600 }}>Download</button>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "notes" && (
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add your personal notes here..."
                  style={{ width:"100%", minHeight:150, padding:12, borderRadius:8, border:"1px solid #e9e9e9", fontSize:13, fontFamily:"'Inter',sans-serif", resize:"vertical" }}
                />
              )}
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"16px 28px", borderTop:"1px solid #e9e9e9", background:"#fff" }}>
          <button onClick={handlePrevious} disabled={activeModuleIdx===0 && activeLessonIdx===0} style={{ padding:"10px 16px", borderRadius:8, border:"1px solid #e9e9e9", background:"#fff", color:"#666666", cursor:activeModuleIdx===0 && activeLessonIdx===0?"not-allowed":"pointer", fontSize:13, fontWeight:600, fontFamily:"'Inter',sans-serif", display:"flex", alignItems:"center", gap:6, opacity:activeModuleIdx===0 && activeLessonIdx===0?0.5:1 }}>
            <ChevronLeft size={14} /> Previous Lesson
          </button>
          <button onClick={handleNext} disabled={activeModuleIdx===data.length-1 && activeLessonIdx===currentModule.lessons.length-1} style={{ padding:"10px 16px", borderRadius:8, border:"1px solid #e9e9e9", background:"#fff", color:"#666666", cursor:activeModuleIdx===data.length-1 && activeLessonIdx===currentModule.lessons.length-1?"not-allowed":"pointer", fontSize:13, fontWeight:600, fontFamily:"'Inter',sans-serif", display:"flex", alignItems:"center", gap:6, opacity:activeModuleIdx===data.length-1 && activeLessonIdx===currentModule.lessons.length-1?0.5:1 }}>
            Next Lesson <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};


export const QuizEngine = ({ onClose }) => {
  const [cur, setCur] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const total = QUIZ_QUESTIONS.length;

  const handleAnswer = (qi, ai) => { if (!submitted) setAnswers(p=>({...p,[qi]:ai})); };
  const score = Object.keys(answers).filter(k=>answers[k]===QUIZ_QUESTIONS[k]?.correct).length;
  const pct = Math.round((score/total)*100);

  if (showResults) {
    return (
      <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.5)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(4px)" }}>
        <div style={{ background:"#fff", borderRadius:24, padding:44, width:440, textAlign:"center", animation:"scaleIn .25s ease-out" }}>
          <div style={{ width:90, height:90, borderRadius:"50%", margin:"0 auto 20px", background:pct>=80?"#5ba52918":"#e0525218", display:"flex", alignItems:"center", justifyContent:"center" }}>
            {pct>=80 ? <Trophy size={42} color="#5ba529" /> : <AlertCircle size={42} color="#e05252" />}
          </div>
          <div style={{ fontFamily:"'Century Gothic','CenturyGothic','AppleGothic',sans-serif", fontSize:26, fontWeight:700, marginBottom:6 }}>{pct>=80?"Congratulations!":"Keep Learning"}</div>
          <div style={{ fontSize:13, color:"#666666", marginBottom:20 }}>You scored {score} out of {total} ({pct}%)</div>
          <div style={{ display:"flex", justifyContent:"center", gap:6, marginBottom:24 }}>
            {QUIZ_QUESTIONS.map((_,i) => (
              <div key={i} style={{ width:32, height:32, borderRadius:7, background:answers[i]===QUIZ_QUESTIONS[i].correct?"#5ba52918":"#e0525218", color:answers[i]===QUIZ_QUESTIONS[i].correct?"#5ba529":"#e05252", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:12 }}>
                {answers[i]===QUIZ_QUESTIONS[i].correct?<Check size={14} />:<X size={14} />}
              </div>
            ))}
          </div>
          {pct>=80 && <div style={{ padding:14, borderRadius:12, background:"#f4f4f4", marginBottom:20 }}><div style={{ fontSize:11, color:"#666666", marginBottom:3 }}>🎓 Certificate unlocked</div><div style={{ fontSize:13, fontWeight:600 }}>Compliance & Ethics</div></div>}
          <div style={{ display:"flex", gap:8, justifyContent:"center" }}>
            <Btn v="secondary" onClick={onClose}>Close</Btn>
            {pct<80 && <Btn v="accent" onClick={()=>{setCur(0);setAnswers({});setSubmitted(false);setShowResults(false)}}>Retry Quiz</Btn>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.5)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(4px)" }}>
      <div style={{ background:"#fff", borderRadius:24, width:580, maxHeight:"85vh", overflow:"auto", animation:"scaleIn .25s ease-out" }}>
        <div style={{ padding:"20px 28px", borderBottom:"1px solid #e9e9e9", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <div style={{ fontFamily:"'Century Gothic','CenturyGothic','AppleGothic',sans-serif", fontSize:18, fontWeight:700 }}>Knowledge Check</div>
            <div style={{ fontSize:12, color:"#666666", marginTop:3 }}>Question {cur+1} of {total}</div>
          </div>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer" }}><X size={18} color="#666666" /></button>
        </div>
        {/* Progress dots */}
        <div style={{ padding:"0 28px", paddingTop:4 }}>
          <div style={{ display:"flex", gap:3, marginTop:14 }}>
            {QUIZ_QUESTIONS.map((_,i)=>(
              <div key={i} onClick={()=>setCur(i)} style={{ flex:1, height:4, borderRadius:2, cursor:"pointer", background:i===cur?"#0955ff":answers[i]!==undefined?"#0955ff60":"#e9e9e9", transition:"background .2s" }} />
            ))}
          </div>
        </div>
        {/* Question */}
        <div style={{ padding:"24px 28px" }}>
          <p style={{ fontSize:15, fontWeight:600, lineHeight:1.5, marginBottom:20 }}>{QUIZ_QUESTIONS[cur].question}</p>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {QUIZ_QUESTIONS[cur].options.map((opt,i) => {
              const sel = answers[cur]===i;
              return (
                <button key={i} onClick={()=>handleAnswer(cur,i)} style={{
                  display:"flex", alignItems:"center", gap:12, padding:"12px 16px", borderRadius:11, width:"100%",
                  border:sel?"2px solid #0955ff":"1px solid #e9e9e9", background:sel?"#0955ff10":"#fff",
                  cursor:"pointer", fontSize:13, fontFamily:"'Inter',sans-serif", textAlign:"left", transition:"all .2s"
                }}
                onMouseEnter={e=>{if(!sel)e.currentTarget.style.borderColor="#0955ff60"}} onMouseLeave={e=>{if(!sel)e.currentTarget.style.borderColor="#e9e9e9"}}>
                  <div style={{ width:26, height:26, borderRadius:7, border:sel?"2px solid #0955ff":"1.5px solid #d1d3dc", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, background:sel?"#0955ff":"transparent" }}>
                    {sel && <Check size={13} color="#fff" />}
                  </div>
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
        <div style={{ padding:"14px 28px 22px", display:"flex", justifyContent:"space-between" }}>
          <Btn v="ghost" onClick={()=>setCur(Math.max(0,cur-1))} icon={ChevronLeft} style={{ visibility:cur===0?"hidden":"visible" }}>Previous</Btn>
          {cur<total-1 ? (
            <Btn onClick={()=>setCur(cur+1)}>Next <ChevronRight size={14} style={{ marginLeft:3 }} /></Btn>
          ) : (
            <Btn v="accent" onClick={()=>{setSubmitted(true);setTimeout(()=>setShowResults(true),600)}} style={{ opacity:Object.keys(answers).length<total?.5:1 }}>Submit Quiz</Btn>
          )}
        </div>
      </div>
    </div>
  );
};