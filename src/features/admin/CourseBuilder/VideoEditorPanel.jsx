import { Video, Play, Upload, FileText, X } from "lucide-react";
import { inputStyle, labelStyle } from "./styles";

export const VideoEditorPanel = ({ lesson, mi, li, actions }) => {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#00006e", display: "flex", alignItems: "center", gap: 8 }}><Video size={16} color="#0955ff" /> Video Content</div>
        <div>
          <div style={{ display: "flex", gap: 0, marginBottom: 12 }}>
            {["upload", "url"].map(t => (
              <button key={t} onClick={() => actions.updateLessonContent(mi, li, "videoSource", t)} style={{
                padding: "8px 18px", fontSize: 12, fontWeight: (lesson.videoSource || "upload") === t ? 600 : 400, cursor: "pointer",
                background: (lesson.videoSource || "upload") === t ? "#fff" : "#f4f4f4", color: (lesson.videoSource || "upload") === t ? "#00006e" : "#666666",
                border: "1px solid #e9e9e9", borderBottom: (lesson.videoSource || "upload") === t ? "1px solid #fff" : "1px solid #e9e9e9",
                borderRadius: t === "upload" ? "8px 0 0 0" : "0 8px 0 0", fontFamily: "'Inter',sans-serif",
                marginBottom: -1, position: "relative", zIndex: (lesson.videoSource || "upload") === t ? 1 : 0
              }}>{t === "upload" ? "Upload Video" : "Paste URL"}</button>
            ))}
          </div>

          {(lesson.videoSource || "upload") === "upload" ? (
            <div style={{ border: "2px dashed #c2cfe3", borderRadius: "0 10px 10px 10px", padding: "32px 20px", textAlign: "center", cursor: "pointer", transition: "all .2s", background: "#fff" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#0955ff"; e.currentTarget.style.background = "#f0f4ff" }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#c2cfe3"; e.currentTarget.style.background = "#fff" }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: "#0955ff10", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px" }}>
                <Upload size={22} color="#0955ff" />
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#00006e", marginBottom: 3 }}>Drag & drop your video file</div>
              <div style={{ fontSize: 12, color: "#666666", marginBottom: 8 }}>or <span style={{ color: "#0955ff", fontWeight: 600, cursor: "pointer" }}>browse files</span></div>
              <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
                {["MP4", "MOV", "WEBM", "AVI"].map(f => (
                  <span key={f} style={{ fontSize: 9, padding: "2px 7px", borderRadius: 4, background: "#f4f4f4", color: "#999999", fontWeight: 600, letterSpacing: ".5px" }}>{f}</span>
                ))}
                <span style={{ fontSize: 10, color: "#999999" }}>Max 2GB</span>
              </div>
            </div>
          ) : (
            <div style={{ background: "#fff", borderRadius: "0 10px 10px 10px", border: "1px solid #e9e9e9", padding: 14 }}>
              <label style={labelStyle}>Video URL</label>
              <input style={inputStyle} placeholder="https://youtube.com/watch?v=... or https://vimeo.com/..." value={lesson.videoUrl || ""}
                onChange={e => actions.updateLessonContent(mi, li, "videoUrl", e.target.value)}
                onFocus={e => e.target.style.borderColor = "#0955ff"} onBlur={e => e.target.style.borderColor = "#e9e9e9"} />
              <div style={{ fontSize: 10, color: "#999999", marginTop: 6, display: "flex", gap: 12 }}>
                <span>Supported: YouTube, Vimeo, Wistia, Loom</span>
              </div>
            </div>
          )}
        </div>

        <div style={{ background: "#1a1a2e", borderRadius: 12, aspectRatio: "16/9", position: "relative", overflow: "hidden", cursor: "pointer" }}>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #1a1a2e 0%, #2d2d4e 50%, #1a1a2e 100%)" }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8, zIndex: 1 }}>
            <div style={{ width: 56, height: 56, borderRadius: 28, background: "rgba(255,255,255,.15)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", transition: "transform .2s" }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"} onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
              <Play size={24} color="#fff" style={{ marginLeft: 3 }} />
            </div>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,.5)" }}>Preview not available — upload to enable</span>
          </div>
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: "rgba(255,255,255,.1)" }}>
            <div style={{ width: "35%", height: "100%", background: "#0955ff", borderRadius: 2 }} />
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#00006e" }}>Details</div>
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e9e9e9", padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <label style={labelStyle}>Duration</label>
            <input style={inputStyle} placeholder="e.g. 18:50" value={lesson.videoDuration || ""}
              onChange={e => actions.updateLessonContent(mi, li, "videoDuration", e.target.value)}
              onFocus={e => e.target.style.borderColor = "#0955ff"} onBlur={e => e.target.style.borderColor = "#e9e9e9"} />
          </div>
          <div>
            <label style={labelStyle}>Thumbnail</label>
            <div style={{ border: "1px dashed #e9e9e9", borderRadius: 8, padding: 12, textAlign: "center", cursor: "pointer", transition: "border-color .15s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "#0955ff"} onMouseLeave={e => e.currentTarget.style.borderColor = "#e9e9e9"}>
              <Upload size={14} color="#999999" style={{ margin: "0 auto 4px" }} />
              <div style={{ fontSize: 10, color: "#999999" }}>Upload thumbnail</div>
            </div>
          </div>
          <div>
            <label style={labelStyle}>Captions / Subtitles</label>
            <div style={{ display: "flex", gap: 6 }}>
              <span style={{ padding: "4px 10px", borderRadius: 6, fontSize: 10, background: "#f4f4f4", color: "#666666", border: "1px solid #e9e9e9", fontWeight: 500 }}>English ✓</span>
              <button style={{ padding: "4px 10px", borderRadius: 6, fontSize: 10, background: "#fff", color: "#0955ff", border: "1px dashed #0955ff60", fontWeight: 600, cursor: "pointer", fontFamily: "'Inter',sans-serif" }}>+ Add language</button>
            </div>
          </div>
        </div>

        <div style={{ fontSize: 14, fontWeight: 700, color: "#00006e" }}>Transcript</div>
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e9e9e9", overflow: "hidden" }}>
          <div style={{ display: "flex", gap: 6, padding: "8px 12px", borderBottom: "1px solid #f4f4f4", background: "#fafbfc" }}>
            <button style={{ padding: "3px 8px", borderRadius: 4, fontSize: 10, background: "#0955ff10", color: "#0955ff", border: "none", fontWeight: 600, cursor: "pointer", fontFamily: "'Inter',sans-serif" }}>Type</button>
            <button style={{ padding: "3px 8px", borderRadius: 4, fontSize: 10, background: "#fff", color: "#666666", border: "1px solid #e9e9e9", fontWeight: 500, cursor: "pointer", fontFamily: "'Inter',sans-serif" }}>Upload .srt</button>
            <button style={{ padding: "3px 8px", borderRadius: 4, fontSize: 10, background: "#fff", color: "#666666", border: "1px solid #e9e9e9", fontWeight: 500, cursor: "pointer", fontFamily: "'Inter',sans-serif" }}>Auto-generate</button>
          </div>
          <textarea style={{ ...inputStyle, height: 90, resize: "vertical", borderRadius: 0, border: "none", fontSize: 12 }} placeholder="Paste or type your transcript here. Timestamps optional — e.g.&#10;[00:00] Welcome to this lesson...&#10;[00:15] Today we'll cover..." value={lesson.transcript || ""}
            onChange={e => actions.updateLessonContent(mi, li, "transcript", e.target.value)} />
        </div>

        <div style={{ fontSize: 14, fontWeight: 700, color: "#00006e", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>Resources</span>
          <button onClick={() => actions.addResource(mi, li)} style={{ background: "none", border: "none", cursor: "pointer", color: "#0955ff", fontSize: 11, fontWeight: 600, padding: 0, fontFamily: "'Inter',sans-serif" }}>+ Add</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {(lesson.resources || []).map((res, ri) => (
            <div key={ri} style={{ display: "flex", gap: 6, alignItems: "center", padding: "8px 10px", background: "#fff", borderRadius: 8, border: "1px solid #e9e9e9" }}>
              <FileText size={14} color="#0955ff" />
              <input style={{ ...inputStyle, flex: 1, padding: "4px 8px", fontSize: 11, border: "none", background: "transparent" }} placeholder="File name" value={res.name}
                onChange={e => actions.updateResource(mi, li, ri, "name", e.target.value)} />
              <select style={{ ...inputStyle, width: 70, padding: "4px 6px", fontSize: 10 }} value={res.type}
                onChange={e => actions.updateResource(mi, li, ri, "type", e.target.value)}>
                <option value="pdf">PDF</option><option value="doc">DOC</option><option value="xls">XLS</option><option value="ppt">PPT</option>
              </select>
              <button onClick={() => actions.removeResource(mi, li, ri)} style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}><X size={12} color="#999999" /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
