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
import { TENANTS, USERS, COURSES, LEARNERS, LEARNING_PATHS, QUIZ_QUESTIONS, CERTIFICATES, ENROLLMENT_DATA, TYPE_COLORS, TYPE_LABELS, STATUS_COLORS, ALERTS, CALENDAR_EVENTS, PLAYER_LESSONS } from "./data/mockData";
import { StatCard, ProgressBar, Badge, Btn, SearchInput, FilterChips, SectionHead } from "./components/ui";
import { Sidebar, Header, TenantModal, InviteModal, ScormImportModal } from "./components/layout";
import { CourseDetail, CoursePlayer, QuizEngine } from "./features/shared";
import { AdminDashboard, CoursesView, CourseBuilder, PITCH_SUBMISSIONS, PitchReviews, PathsView, LearnersView, CERT_TEMPLATES, DYNAMIC_FIELDS, CertsView, SettingsView } from "./features/admin";
import { MyPitches, MyLearning, MyCalendar, MyCerts } from "./features/learner";


const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

const styleEl = document.createElement("style");
styleEl.textContent = `
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:'Inter',sans-serif;background:#ffffff;color:#00006e;overflow:hidden;font-weight:450}
  ::-webkit-scrollbar{width:5px}
  ::-webkit-scrollbar-track{background:transparent}
  ::-webkit-scrollbar-thumb{background:#d1d3dc;border-radius:3px}
  ::-webkit-scrollbar-thumb:hover{background:#999999}
  @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
  @keyframes scaleIn{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}
  @keyframes barFill{from{width:0}}
  .anim{animation:fadeIn .35s ease-out both}
  .d1{animation-delay:.04s}.d2{animation-delay:.08s}.d3{animation-delay:.12s}
  .d4{animation-delay:.16s}.d5{animation-delay:.2s}.d6{animation-delay:.24s}
`;
document.head.appendChild(styleEl);


export default function LMSPlatform() {
  const [role, setRole] = useState("admin");
  const [view, setView] = useState("dashboard");
  const [tenant, setTenant] = useState(TENANTS[0]);
  const [tenantModal, setTenantModal] = useState(false);
  const [inviteModal, setInviteModal] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [quizOpen, setQuizOpen] = useState(false);
  const [scormModal, setScormModal] = useState(false);
  const [coursePlayer, setCoursePlayer] = useState(false);

  const user = USERS[role];

  useEffect(() => {
    setView(role === "admin" ? "dashboard" : "my-learning");
    setSelectedCourse(null);
    setNotifOpen(false);
  }, [role]);

  // Close notif on outside click
  useEffect(() => {
    const handler = () => setNotifOpen(false);
    if (notifOpen) { setTimeout(() => document.addEventListener("click", handler), 0); return () => document.removeEventListener("click", handler); }
  }, [notifOpen]);

  const renderView = () => {
    switch (view) {
      case "dashboard": return <AdminDashboard openInvite={() => setInviteModal(true)} setView={setView} />;
      case "courses": return <CoursesView setView={setView} setSelectedCourse={setSelectedCourse} openScorm={() => setScormModal(true)} />;
      case "course-detail": return <CourseDetail course={selectedCourse} setView={setView} startQuiz={() => setQuizOpen(true)} setCoursePlayer={setCoursePlayer} />;
      case "course-builder": return <CourseBuilder setView={setView} />;
      case "paths": return <PathsView />;
      case "learners": return <LearnersView openInvite={() => setInviteModal(true)} />;
      case "pitch-reviews": return <PitchReviews setView={setView} />;
      case "certificates": return <CertsView />;
      case "settings": return <SettingsView />;
      case "my-learning": return <MyLearning startQuiz={() => setQuizOpen(true)} />;
      case "my-pitches": return <MyPitches />;
      case "my-calendar": return <MyCalendar />;
      case "my-certs": return <MyCerts />;
      default: return <AdminDashboard openInvite={() => setInviteModal(true)} setView={setView} />;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: "#ffffff" }}>
      {coursePlayer && <CoursePlayer onClose={() => setCoursePlayer(false)} />}
      <Sidebar view={view} setView={v => { setView(v); setSelectedCourse(null) }} role={role} tenant={tenant} openTenantModal={() => setTenantModal(true)} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Header role={role} setRole={setRole} user={user} notifOpen={notifOpen} setNotifOpen={setNotifOpen} />
        <main style={{ flex: 1, overflow: "auto", padding: 28 }} key={view + role}>{renderView()}</main>
      </div>
      <TenantModal open={tenantModal} onClose={() => setTenantModal(false)} tenants={TENANTS} current={tenant} onSwitch={setTenant} />
      <InviteModal open={inviteModal} onClose={() => setInviteModal(false)} />
      <ScormImportModal open={scormModal} onClose={() => setScormModal(false)} />
      {quizOpen && <QuizEngine onClose={() => setQuizOpen(false)} />}
    </div>
  );
}