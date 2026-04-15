import { ChevronRight, Upload } from "lucide-react";
import { Btn } from "../../../components/ui";
import { inputStyle, labelStyle } from "./styles";

export const CourseDetailsStep = ({ courseData, setCourseData, onNext }) => {
  return (
    <div style={{ maxWidth: 560 }}>
      <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: "1px solid #e9e9e9" }}>
        <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 18 }}>Course Information</div>
        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>Course Title</label>
          <input style={inputStyle} placeholder="e.g. Workplace Safety Fundamentals" value={courseData.title} onChange={e => setCourseData(p => ({ ...p, title: e.target.value }))}
            onFocus={e => e.target.style.borderColor = "#0955ff"} onBlur={e => e.target.style.borderColor = "#e9e9e9"} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
          <div>
            <label style={labelStyle}>Training Type</label>
            <select style={inputStyle} value={courseData.type} onChange={e => setCourseData(p => ({ ...p, type: e.target.value }))}>
              <option value="emp">Employee</option><option value="cli">Client</option><option value="par">Partner</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Category</label>
            <select style={inputStyle} value={courseData.category} onChange={e => setCourseData(p => ({ ...p, category: e.target.value }))}>
              <option>Intro</option><option>Product</option><option>Data</option><option>Channels</option><option>Campaigns</option><option>Analytics</option><option>Certification</option><option>Support</option><option>Technical</option>
            </select>
          </div>
        </div>
        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>Description</label>
          <textarea style={{ ...inputStyle, height: 90, resize: "vertical" }} placeholder="Describe what learners will gain from this course..." value={courseData.desc} onChange={e => setCourseData(p => ({ ...p, desc: e.target.value }))}
            onFocus={e => e.target.style.borderColor = "#0955ff"} onBlur={e => e.target.style.borderColor = "#e9e9e9"} />
        </div>
        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>Thumbnail</label>
          <div style={{ border: "2px dashed #e9e9e9", borderRadius: 10, padding: 20, textAlign: "center", cursor: "pointer", transition: "border-color .2s" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "#0955ff"} onMouseLeave={e => e.currentTarget.style.borderColor = "#e9e9e9"}>
            <Upload size={20} color="#999999" style={{ margin: "0 auto 6px" }} />
            <div style={{ fontSize: 12, color: "#666666" }}>Click to upload or drag & drop</div>
            <div style={{ fontSize: 10, color: "#999999", marginTop: 3 }}>PNG, JPG up to 2MB</div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
          <div><label style={labelStyle}>Estimated Duration</label><input style={inputStyle} placeholder="e.g. 2h 30m" /></div>
          <div><label style={labelStyle}>Pass Threshold</label><input style={inputStyle} placeholder="e.g. 70%" defaultValue="70%" /></div>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 18 }}>
          <Btn v="accent" onClick={onNext}>Next: Add Modules <ChevronRight size={14} /></Btn>
        </div>
      </div>
    </div>
  );
};
