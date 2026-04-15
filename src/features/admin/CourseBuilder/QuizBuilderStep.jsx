import { ArrowLeft, Check, Trash2, AlertCircle } from "lucide-react";
import { Badge, Btn } from "../../../components/ui";
import { inputStyle, labelStyle } from "./styles";

export const QuizBuilderStep = ({ quizQuestions, actions }) => {
  return (
    <div>
      <button onClick={() => actions.setQuizBuilder(null)} style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "#666666", fontFamily: "'Inter',sans-serif", marginBottom: 14 }}>
        <ArrowLeft size={15} /> Back to Modules
      </button>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>Quiz Builder</div>
          <div style={{ fontSize: 12, color: "#666666", marginTop: 2 }}>{quizQuestions.length} questions</div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <Btn v="secondary" onClick={() => actions.addQuestion("mc")} style={{ fontSize: 11, padding: "6px 11px" }}>+ Multiple Choice</Btn>
          <Btn v="secondary" onClick={() => actions.addQuestion("tf")} style={{ fontSize: 11, padding: "6px 11px" }}>+ True / False</Btn>
          <Btn v="secondary" onClick={() => actions.addQuestion("freetext")} style={{ fontSize: 11, padding: "6px 11px" }}>+ Free Text</Btn>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {quizQuestions.map((q, qi) => (
          <div key={qi} style={{ background: "#fff", borderRadius: 14, border: "1px solid #e9e9e9", overflow: "hidden" }}>
            <div style={{ padding: "12px 16px", borderBottom: "1px solid #e9e9e9", display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 26, height: 26, borderRadius: 7, background: "#9b5faa18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#9b5faa" }}>Q{qi + 1}</div>
              <Badge color={q.type === "mc" ? "#9b5faa" : q.type === "tf" ? "#26ade0" : "#0955ff"}>
                {q.type === "mc" ? "Multiple Choice" : q.type === "tf" ? "True / False" : "Free Text"}
              </Badge>
              <div style={{ flex: 1 }} />
              <button onClick={() => actions.removeQuestion(qi)} style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}><Trash2 size={14} color="#e05252" /></button>
            </div>
            <div style={{ padding: 16 }}>
              <div style={{ marginBottom: 12 }}>
                <label style={labelStyle}>Question</label>
                <input style={inputStyle} placeholder="Enter your question..." value={q.question} onChange={e => actions.updateQuestion(qi, "question", e.target.value)}
                  onFocus={e => e.target.style.borderColor = "#0955ff"} onBlur={e => e.target.style.borderColor = "#e9e9e9"} />
              </div>

              {q.type === "mc" && (
                <div>
                  <label style={labelStyle}>Options (click radio to set correct answer)</label>
                  <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                    {q.options.map((opt, oi) => (
                      <div key={oi} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div onClick={() => actions.updateQuestion(qi, "correct", oi)} style={{
                          width: 20, height: 20, borderRadius: 10, border: q.correct === oi ? "2px solid #5ba529" : "1.5px solid #d1d3dc",
                          background: q.correct === oi ? "#5ba529" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0
                        }}>{q.correct === oi && <Check size={11} color="#fff" />}</div>
                        <input style={{ ...inputStyle, padding: "7px 10px", fontSize: 12 }} placeholder={`Option ${String.fromCharCode(65 + oi)}`} value={opt}
                          onChange={e => actions.updateOption(qi, oi, e.target.value)}
                          onFocus={e => e.target.style.borderColor = "#0955ff"} onBlur={e => e.target.style.borderColor = "#e9e9e9"} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {q.type === "tf" && (
                <div>
                  <label style={labelStyle}>Correct Answer</label>
                  <div style={{ display: "flex", gap: 8 }}>
                    {["True", "False"].map((opt, oi) => (
                      <button key={oi} onClick={() => actions.updateQuestion(qi, "correct", oi)} style={{
                        flex: 1, padding: "10px 16px", borderRadius: 9, fontSize: 13, fontWeight: 600, cursor: "pointer",
                        border: q.correct === oi ? "2px solid #5ba529" : "1px solid #e9e9e9",
                        background: q.correct === oi ? "#5ba52918" : "#fff", color: q.correct === oi ? "#5ba529" : "#666666",
                        fontFamily: "'Inter',sans-serif", transition: "all .2s"
                      }}>{opt}</button>
                    ))}
                  </div>
                </div>
              )}

              {q.type === "freetext" && (
                <div>
                  <label style={labelStyle}>Expected Answer / Rubric (for manual grading)</label>
                  <textarea style={{ ...inputStyle, height: 60, resize: "vertical" }} placeholder="Describe the expected answer or grading criteria..."
                    onFocus={e => e.target.style.borderColor = "#0955ff"} onBlur={e => e.target.style.borderColor = "#e9e9e9"} />
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8, padding: "8px 12px", borderRadius: 8, background: "#0955ff10" }}>
                    <AlertCircle size={14} color="#0955ff" />
                    <span style={{ fontSize: 11, color: "#0955ff" }}>Free text responses require manual grading by an instructor.</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 18 }}>
        <Btn v="accent" onClick={() => actions.setQuizBuilder(null)} icon={Check}>Save Quiz</Btn>
      </div>
    </div>
  );
};
