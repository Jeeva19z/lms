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


const hover = (e, up) => {
  e.currentTarget.style.transform = up ? "translateY(-2px)" : "translateY(0)";
  e.currentTarget.style.boxShadow = up ? "0 8px 24px rgba(0,0,0,.06)" : "none";
};

export const StatCard = ({ icon: Icon, label, value, sub, color, d = 1 }) => (
  <div className={`anim d${d}`} style={{ background:"#fff", borderRadius:16, padding:"22px 24px", flex:1, minWidth:180, border:"1px solid #e9e9e9", position:"relative", overflow:"hidden", transition:"transform .2s, box-shadow .2s", cursor:"default" }}
    onMouseEnter={e=>hover(e,true)} onMouseLeave={e=>hover(e,false)}>
    <div style={{ position:"absolute", top:0, right:0, width:100, height:100, background:`radial-gradient(circle at top right,${color}15,transparent)` }} />
    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
      <div style={{ width:36, height:36, borderRadius:9, background:`${color}18`, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <Icon size={18} color={color} />
      </div>
      <span style={{ fontSize:12, color:"#666666", fontWeight:500, letterSpacing:".02em" }}>{label}</span>
    </div>
    <div style={{ fontFamily:"'Century Gothic','CenturyGothic','AppleGothic',sans-serif", fontSize:28, fontWeight:700, color:"#00006e", lineHeight:1 }}>{value}</div>
    {sub && <div style={{ fontSize:11, color:"#999999", marginTop:5 }}>{sub}</div>}
  </div>
);

export const ProgressBar = ({ pct, color = "#0955ff", h = 5 }) => (
  <div style={{ width:"100%", height:h, background:"#e9e9e9", borderRadius:h/2, overflow:"hidden" }}>
    <div style={{ width:`${pct}%`, height:"100%", background:color, borderRadius:h/2, animation:"barFill .6s ease-out", transition:"width .3s" }} />
  </div>
);

export const Badge = ({ children, color = "#0955ff", filled }) => (
  <span style={{ display:"inline-flex", alignItems:"center", padding:"3px 9px", borderRadius:6, fontSize:10, fontWeight:600, letterSpacing:".03em", textTransform:"uppercase", background:filled?color:`${color}18`, color:filled?"#fff":color }}>{children}</span>
);

export const Btn = ({ children, onClick, v = "primary", icon: Icon, style: s = {} }) => {
  const base = { primary:{ background:"#00006e", color:"#f5f7fc", border:"none" }, secondary:{ background:"#fff", color:"#00006e", border:"1px solid #e9e9e9" }, accent:{ background:"#005534", color:"#fff", border:"none" }, ghost:{ background:"transparent", color:"#666666", border:"none" } };
  return (
    <button onClick={onClick} style={{ ...base[v], padding:"9px 16px", borderRadius:10, fontWeight:600, cursor:"pointer", display:"inline-flex", alignItems:"center", gap:7, fontFamily:"'Inter',sans-serif", fontSize:12, transition:"all .2s", ...s }}
      onMouseEnter={e=>{e.currentTarget.style.opacity=".85"}} onMouseLeave={e=>{e.currentTarget.style.opacity="1"}}>
      {Icon && <Icon size={15} />}{children}
    </button>
  );
};

export const SearchInput = ({ value, onChange, placeholder = "Search..." }) => (
  <div style={{ position:"relative", flex:1, maxWidth:360 }}>
    <Search size={15} color="#999999" style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)" }} />
    <input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
      style={{ width:"100%", padding:"9px 14px 9px 36px", borderRadius:10, border:"1px solid #e9e9e9", background:"#fff", fontSize:12, fontFamily:"'Inter',sans-serif", color:"#00006e", outline:"none", transition:"border-color .2s" }}
      onFocus={e=>e.target.style.borderColor="#0955ff"} onBlur={e=>e.target.style.borderColor="#e9e9e9"} />
  </div>
);

export const FilterChips = ({ options, active, onSelect }) => (
  <div style={{ display:"flex", gap:3, background:"#f4f4f4", borderRadius:10, padding:3 }}>
    {options.map(o => (
      <button key={o.value} onClick={()=>onSelect(o.value)} style={{
        padding:"6px 13px", borderRadius:8, border:"none", fontSize:11, fontWeight:active===o.value?600:500,
        fontFamily:"'Inter',sans-serif", cursor:"pointer",
        background:active===o.value?"#00006e":"transparent", color:active===o.value?"#f5f7fc":"#666666", transition:"all .2s"
      }}>{o.label}</button>
    ))}
  </div>
);

export const SectionHead = ({ title, sub, children }) => (
  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20 }}>
    <div>
      <h1 style={{ fontFamily:"'Century Gothic','CenturyGothic','AppleGothic',sans-serif", fontSize:26, fontWeight:700 }}>{title}</h1>
      {sub && <p style={{ color:"#666666", fontSize:13, marginTop:3 }}>{sub}</p>}
    </div>
    {children && <div style={{ display:"flex", gap:8 }}>{children}</div>}
  </div>
);