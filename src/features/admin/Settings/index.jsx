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


export const SettingsView = () => {
  const inputStyle = { width: "100%", padding: "9px 12px", borderRadius: 9, border: "1px solid #e9e9e9", fontSize: 12, fontFamily: "'Inter',sans-serif", color: "#00006e", outline: "none" };
  const labelStyle = { fontSize: 10, fontWeight: 600, color: "#666666", marginBottom: 4, display: "block", textTransform: "uppercase", letterSpacing: ".3px" };
  return (
    <div className="anim">
      <SectionHead title="Settings" sub="Platform configuration" />
      <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: "1px solid #e9e9e9", maxWidth: 480 }}>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>General Settings</div>
        <div style={{ marginBottom: 12 }}><label style={labelStyle}>Platform Name</label><input style={inputStyle} defaultValue="RESUL LMS" /></div>
        <div style={{ marginBottom: 12 }}><label style={labelStyle}>Admin Display Name</label><input style={inputStyle} defaultValue="Sneha Subramanian" /></div>
        <div style={{ marginBottom: 12 }}><label style={labelStyle}>Default Language</label><select style={inputStyle}><option>English</option><option>Hindi</option><option>Tamil</option></select></div>
        <div style={{ marginBottom: 16 }}><label style={labelStyle}>Time Zone</label><select style={inputStyle}><option>Asia/Kolkata (IST +5:30)</option><option>UTC</option></select></div>
        <Btn v="primary">Save Settings</Btn>
      </div>
    </div>
  );
};

