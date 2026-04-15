import { useState } from "react";
import { Download, UserPlus } from "lucide-react";
import { LEARNERS, TYPE_COLORS, TYPE_LABELS, STATUS_COLORS } from "../../../data/mockData";
import { ProgressBar, Badge, Btn, SearchInput, FilterChips, SectionHead } from "../../../components/ui";
import { LearnerDetail } from "./LearnerDetail";

export const LearnersView = ({ openInvite }) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const filtered = LEARNERS.filter(l =>
    (filter === "all" || l.type === filter) &&
    (l.name.toLowerCase().includes(search.toLowerCase()) || l.email.toLowerCase().includes(search.toLowerCase()))
  );

  if (selected) {
    return <LearnerDetail learner={selected} onBack={() => setSelected(null)} />;
  }

  return (
    <div className="anim">
      <SectionHead title="Learners" sub={`${LEARNERS.length} total`}>
        <Btn v="secondary" icon={Download}>Export CSV</Btn>
        <Btn icon={UserPlus} onClick={openInvite}>Invite Learner</Btn>
      </SectionHead>
      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <SearchInput value={search} onChange={setSearch} placeholder="Search learners..." />
        <FilterChips active={filter} onSelect={setFilter} options={[{ value: "all", label: `All (${LEARNERS.length})` }, { value: "emp", label: "Employee" }, { value: "cli", label: "Client" }, { value: "par", label: "Partner" }]} />
      </div>
      <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #e9e9e9", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead><tr style={{ borderBottom: "1px solid #e9e9e9" }}>{["Learner", "Type", "Tags", "Progress", "Status", ""].map(h => <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 10, fontWeight: 600, color: "#666666", textTransform: "uppercase", letterSpacing: ".3px" }}>{h}</th>)}</tr></thead>
          <tbody>
            {filtered.map((l, i) => (
              <tr key={l.id} className={`anim d${Math.min(i + 1, 4)}`} style={{ borderBottom: i < filtered.length - 1 ? "1px solid #f4f4f4" : "none", cursor: "pointer", transition: "background .15s" }}
                onMouseEnter={e => e.currentTarget.style.background = "#f0f8ff"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                onClick={() => setSelected(l)}>
                <td style={{ padding: "10px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: `${l.color}20`, color: l.color, fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{l.avatar}</div>
                    <div><div style={{ fontWeight: 600 }}>{l.name}</div><div style={{ fontSize: 10, color: "#999999" }}>{l.email}</div></div>
                  </div>
                </td>
                <td style={{ padding: "10px 16px" }}><Badge color={TYPE_COLORS[l.type]}>{TYPE_LABELS[l.type]}</Badge></td>
                <td style={{ padding: "10px 16px" }}><div style={{ display: "flex", gap: 4 }}>{l.tags.map(t => <span key={t} style={{ fontSize: 10, padding: "2px 7px", borderRadius: 6, background: "#f4f4f4", color: "#666666", border: "1px solid #e9e9e9", fontWeight: 500 }}>{t}</span>)}</div></td>
                <td style={{ padding: "10px 16px" }}><div style={{ display: "flex", alignItems: "center", gap: 7 }}><div style={{ width: 70 }}><ProgressBar pct={l.progress} color="#0955ff" /></div><span style={{ fontSize: 11, fontWeight: 600, color: "#00006e" }}>{l.progress}%</span></div></td>
                <td style={{ padding: "10px 16px" }}><Badge color={STATUS_COLORS[l.status]}>{l.status}</Badge></td>
                <td style={{ padding: "10px 16px" }}><Btn v="ghost" style={{ fontSize: 11, padding: "4px 8px" }}>View →</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
