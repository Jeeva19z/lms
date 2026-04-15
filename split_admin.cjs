const fs = require('fs');

const code = fs.readFileSync('src/features/admin/index.jsx', 'utf-8');

const baseImports = `import { useState, useEffect, useMemo } from "react";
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
import { TENANTS, USERS, COURSES, LEARNERS, LEARNING_PATHS, QUIZ_QUESTIONS, CERTIFICATES, ENROLLMENT_DATA, TYPE_COLORS, TYPE_LABELS, STATUS_COLORS, ALERTS, CALENDAR_EVENTS, PLAYER_LESSONS, PITCH_SUBMISSIONS, CERT_TEMPLATES, DYNAMIC_FIELDS } from "../../data/mockData";
import { StatCard, ProgressBar, Badge, Btn, SearchInput, FilterChips, SectionHead } from "../../components/ui";
import { Sidebar, Header, TenantModal, InviteModal, ScormImportModal } from "../../components/layout";
import { CourseDetail, CoursePlayer, QuizEngine } from "../shared";

const hover = (e, up) => {
  e.currentTarget.style.transform = up ? "translateY(-2px)" : "translateY(0)";
  e.currentTarget.style.boxShadow = up ? "0 8px 24px rgba(0,0,0,.06)" : "none";
};
`;

function extractFunction(name) {
  const regex = new RegExp(`export const ${name} = [\\s\\S]*?(?=\\nexport const |$)`, "g");
  const match = code.match(regex);
  if (!match) return "";
  return match[0];
}

const comps = {
  Dashboard: ["AdminDashboard"],
  Courses: ["CoursesView"],
  CourseBuilder: ["CourseBuilder"],
  Pitches: ["PITCH_SUBMISSIONS", "PitchReviews"],
  Paths: ["PathsView"],
  Learners: ["LearnersView"],
  Certificates: ["CERT_TEMPLATES", "DYNAMIC_FIELDS", "CertsView"],
  Settings: ["SettingsView"]
};

Object.entries(comps).forEach(([folder, funcs]) => {
  const dir = `src/features/admin/${folder}`;
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  
  let content = baseImports + "\n\n";
  funcs.forEach(f => {
    content += extractFunction(f) + "\n\n";
  });
  
  fs.writeFileSync(`${dir}/index.jsx`, content);
});

// Create barrel file
fs.writeFileSync('src/features/admin/index.jsx', Object.keys(comps).map(k => `export * from './${k}';`).join('\n'));
console.log("Admin split 1 complete");
