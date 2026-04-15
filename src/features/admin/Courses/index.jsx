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
import { TENANTS, USERS, COURSES, LEARNERS, LEARNING_PATHS, QUIZ_QUESTIONS, CERTIFICATES, ENROLLMENT_DATA, TYPE_COLORS, TYPE_LABELS, STATUS_COLORS, ALERTS, CALENDAR_EVENTS, PLAYER_LESSONS, } from "../../../data/mockData";
import { StatCard, ProgressBar, Badge, Btn, SearchInput, FilterChips, SectionHead } from "../../../components/ui";
import { Sidebar, Header, TenantModal, InviteModal, ScormImportModal } from "../../../components/layout";
import { CourseDetail, CoursePlayer, QuizEngine } from "../../shared";

const hover = (e, up) => {
  e.currentTarget.style.transform = up ? "translateY(-2px)" : "translateY(0)";
  e.currentTarget.style.boxShadow = up ? "0 8px 24px rgba(0,0,0,.06)" : "none";
};


export const CoursesView = ({ setView, setSelectedCourse, openScorm }) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const filtered = COURSES.filter(c =>
    (filter === "all" || c.type === filter) &&
    (c.title.toLowerCase().includes(search.toLowerCase()) || c.instructor.toLowerCase().includes(search.toLowerCase()))
  );
  return (
    <div className="anim">
      <SectionHead title="Courses" sub={`${COURSES.length} courses`}>
        <Btn v="ghost" icon={Video} onClick={() => setView("pitch-reviews")} style={{ color: "#9b5faa" }}>Pitch Reviews (2)</Btn>
        <Btn v="secondary" icon={Package} onClick={openScorm}>Import SCORM</Btn>
        <Btn icon={Plus} onClick={() => setView("course-builder")}>Create Course</Btn>
      </SectionHead>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <SearchInput value={search} onChange={setSearch} placeholder="Search courses or instructors..." />
        <FilterChips active={filter} onSelect={setFilter} options={[
          { value: "all", label: `All (${COURSES.length})` }, { value: "emp", label: "Employee" }, { value: "cli", label: "Client" }, { value: "par", label: "Partner" }
        ]} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {filtered.map((c, i) => (
          <div key={c.id} className={`anim d${Math.min(i + 1, 6)}`} onClick={() => { setSelectedCourse(c); setView("course-detail") }}
            style={{ background: "#fff", borderRadius: 14, border: "1px solid #e9e9e9", overflow: "hidden", cursor: "pointer", transition: "all .2s" }}
            onMouseEnter={e => hover(e, true)} onMouseLeave={e => hover(e, false)}>
            <div style={{ height: 80, background: `linear-gradient(135deg,${TYPE_COLORS[c.type]}25,#f4f4f4)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>{c.thumbnail}</div>
            <div style={{ padding: "14px 16px" }}>
              <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
                <Badge color={TYPE_COLORS[c.type]}>{TYPE_LABELS[c.type]}</Badge>
                {c.status === "draft" && <Badge color="#0955ff" filled>Draft</Badge>}
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 3 }}>{c.title}</div>
              <div style={{ fontSize: 11, color: "#666666", marginBottom: 8 }}>{c.modules} lessons · {c.duration}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, color: "#666666" }}>
                <span>{c.enrolled} enrolled</span>
                <span style={{ display: "flex", alignItems: "center", gap: 3 }}><Star size={12} color="#f9c532" fill="#f9c532" /> {c.rating}</span>
              </div>
            </div>
          </div>
        ))}
        {/* New course card */}
        <div style={{ border: "2px dashed #e9e9e9", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 6, minHeight: 160, cursor: "pointer", background: "#f0f8ff", transition: "border-color .2s" }}
          onMouseEnter={e => e.currentTarget.style.borderColor = "#0955ff"} onMouseLeave={e => e.currentTarget.style.borderColor = "#e9e9e9"}>
          <Plus size={24} color="#999999" /><span style={{ fontSize: 12, color: "#666666", fontWeight: 500 }}>New course</span>
        </div>
      </div>
    </div>
  );
};



