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


export const AdminDashboard = ({ openInvite, setView }) => (
  <div className="anim">
    {/* Hero */}
    <div style={{ background: "#00006e", borderRadius: 16, padding: "22px 28px", color: "#f5f7fc", marginBottom: 20, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -40, right: -40, width: 140, height: 140, borderRadius: "50%", background: "rgba(9,85,255,.1)" }} />
      <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 10, opacity: .5, fontWeight: 500, letterSpacing: ".5px", textTransform: "uppercase", marginBottom: 3 }}>Saturday, 21 March 2026</div>
          <div style={{ fontFamily: "'Century Gothic','CenturyGothic','AppleGothic',sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 2 }}>Welcome back, Sneha!</div>
          <div style={{ fontSize: 12, opacity: .6 }}>Here's what's happening across your LMS today.</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn v="secondary" icon={UserPlus} onClick={openInvite} style={{ fontSize: 11, padding: "7px 12px" }}>Invite learner</Btn>
          <Btn v="accent" icon={Plus} onClick={() => setView("course-builder")} style={{ fontSize: 11, padding: "7px 12px" }}>Create course</Btn>
        </div>
      </div>
    </div>

    {/* Stats */}
    <div style={{ display: "flex", gap: 14, marginBottom: 18, flexWrap: "wrap" }}>
      <StatCard icon={Users} label="Total Learners" value="87" sub="+6 this month" color="#0955ff" d={1} />
      <StatCard icon={BookOpen} label="Active Courses" value="14" sub="+2 this month" color="#26ade0" d={2} />
      <StatCard icon={Target} label="Avg Completion" value="64%" sub="+4% vs last month" color="#9b5faa" d={3} />
      <StatCard icon={Award} label="Certs Issued" value="52" sub="+11 this month" color="#5ba529" d={4} />
    </div>

    {/* Training type cards */}
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 18 }}>
      {[{ l: "Employees", v: "43", c: "#9b5faa" }, { l: "Clients", v: "28", c: "#26ade0" }, { l: "Partners", v: "16", c: "#5ba529" }].map((t, i) => (
        <div key={i} className={`anim d${i + 2}`} style={{ background: "#fff", borderRadius: 12, padding: "14px 18px", border: "1px solid #e9e9e9", borderLeft: `4px solid ${t.c}`, textAlign: "center" }}>
          <div style={{ fontSize: 11, color: "#666666", fontWeight: 500 }}>{t.l}</div>
          <div style={{ fontFamily: "'Century Gothic','CenturyGothic','AppleGothic',sans-serif", fontSize: 24, fontWeight: 700, color: "#00006e", margin: "3px 0 5px" }}>{t.v}</div>
          <Badge color={t.c}>Active</Badge>
        </div>
      ))}
    </div>

    {/* Charts row */}
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 18 }}>
      {/* Course completion */}
      <div className="anim d5" style={{ background: "#fff", borderRadius: 16, border: "1px solid #e9e9e9", overflow: "hidden" }}>
        <div style={{ padding: "14px 18px", borderBottom: "1px solid #e9e9e9", fontSize: 13, fontWeight: 600, color: "#00006e" }}>Course Completion</div>
        <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
          {[{ n: "Workplace Safety", p: 86, c: "#5ba529" }, { n: "Customer Handling", p: 64, c: "#0955ff" }, { n: "Product Onboarding", p: 78, c: "#26ade0" }, { n: "Partner Certification", p: 42, c: "#e05252" }].map(c => (
            <div key={c.n}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 5 }}>
                <span style={{ fontWeight: 600 }}>{c.n}</span>
                <span style={{ fontWeight: 700, color: c.p >= 70 ? "#5ba529" : c.p >= 50 ? "#0955ff" : "#e05252" }}>{c.p}%</span>
              </div>
              <ProgressBar pct={c.p} color={c.c} h={6} />
            </div>
          ))}
        </div>
      </div>
      {/* Alerts */}
      <div className="anim d6" style={{ background: "#fff", borderRadius: 16, border: "1px solid #e9e9e9", overflow: "hidden" }}>
        <div style={{ padding: "14px 18px", borderBottom: "1px solid #e9e9e9", fontSize: 13, fontWeight: 600, color: "#00006e" }}>Recent Alerts</div>
        {ALERTS.map((a, i) => (
          <div key={i} style={{ display: "flex", gap: 9, padding: "11px 18px", borderBottom: i < ALERTS.length - 1 ? "1px solid #f4f4f4" : "none" }}>
            <div style={{ width: 7, height: 7, borderRadius: 4, background: a.dot, marginTop: 4, flexShrink: 0 }} />
            <div style={{ flex: 1, fontSize: 12, lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: a.text.replace(/^([^—]+)/, "<strong>$1</strong>") }} />
            <span style={{ fontSize: 10, color: "#999999" }}>{a.time}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Enrollment trend */}
    <div className="anim d6" style={{ background: "#fff", borderRadius: 16, padding: 22, border: "1px solid #e9e9e9" }}>
      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 16 }}>Enrollment Trends — Last 6 Months</div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={ENROLLMENT_DATA} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e9e9e9" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#666666" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: "#666666" }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e9e9e9", fontSize: 11, fontFamily: "'Inter',sans-serif" }} />
          <Bar dataKey="enrollments" fill="#0955ff" radius={[4, 4, 0, 0]} name="Enrollments" />
          <Bar dataKey="completions" fill="#26ade0" radius={[4, 4, 0, 0]} name="Completions" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);



