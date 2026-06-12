import { useMemo, useState } from "react";
import { useStore, exportStateJson } from "../state/store.jsx";
import { SUBJECTS, TOTALS } from "../content/index.js";
import { modalityStats, struggles, subjectProgress, timeSpentMinutes, totalMastered } from "../engine/adaptive.js";

const MODALITY_LABELS = {
  audio: "🎵 Songs & chants", visual: "👀 Visual matching", kinesthetic: "✋ Drag & sort",
  story: "📚 Story-based", verbal: "💬 Questions & reading", writing: "✍️ Writing & speaking",
};

const FLAG_LABELS = { strong: ["💚 Strong", "mint"], developing: ["💛 Developing", "gold"], "needs-support": ["🧡 Needs support", "pink"] };

function PinGate({ children }) {
  const { state, dispatch } = useStore();
  const [entered, setEntered] = useState("");
  const [ok, setOk] = useState(false);
  const [setting, setSetting] = useState("");

  if (ok) return children;

  if (!state.settings.parentPin) {
    return (
      <div className="card" style={{ maxWidth: 420, margin: "40px auto" }}>
        <h2>Set a parent PIN</h2>
        <p>This keeps the dashboard and settings grown-ups-only.</p>
        <input className="fill-blank-input" style={{ width: 160 }} type="password" inputMode="numeric"
          value={setting} onChange={(e) => setSetting(e.target.value)} placeholder="4+ digits" />
        <button className="btn-primary" style={{ marginLeft: 10 }} disabled={setting.length < 4}
          onClick={() => { dispatch({ type: "UPDATE_SETTINGS", patch: { parentPin: setting } }); setOk(true); }}>
          Save PIN
        </button>
      </div>
    );
  }

  return (
    <div className="card" style={{ maxWidth: 420, margin: "40px auto" }}>
      <h2>Parent dashboard</h2>
      <input className="fill-blank-input" style={{ width: 160 }} type="password" inputMode="numeric"
        value={entered} onChange={(e) => setEntered(e.target.value)} placeholder="PIN" />
      <button className="btn-primary" style={{ marginLeft: 10 }}
        onClick={() => entered === state.settings.parentPin ? setOk(true) : setEntered("")}>
        Open
      </button>
    </div>
  );
}

function Overview() {
  const { state } = useStore();
  const attempts = state.attempts;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const weekAgo = Date.now() - 7 * 86400000;
  const mods = modalityStats(attempts);

  return (
    <div>
      <div className="grid-2">
        <div className="card center">
          <h3>Concepts mastered</h3>
          <p style={{ fontSize: "2.2rem", margin: 4 }}>{totalMastered(attempts)} <small style={{ fontSize: "1rem" }}>/ {TOTALS.concepts}</small></p>
        </div>
        <div className="card center">
          <h3>Time on task</h3>
          <p style={{ fontSize: "1.4rem", margin: 4 }}>
            Today: {timeSpentMinutes(attempts, today.getTime())} min<br />
            <small>This week: {timeSpentMinutes(attempts, weekAgo)} min · All time: {timeSpentMinutes(attempts)} min</small>
          </p>
        </div>
      </div>

      <div className="card">
        <h3>Progress by subject</h3>
        {Object.entries(SUBJECTS).map(([id, meta]) => {
          const p = subjectProgress(attempts, id);
          return (
            <div key={id} className="row" style={{ marginBottom: 8 }}>
              <span style={{ width: 150 }}>{meta.emoji} {meta.label}</span>
              <div className="bar-track"><div className="bar-fill" style={{ width: `${p.pct}%` }} /></div>
              <span style={{ width: 110 }}><small>{p.mastered}/{p.concepts} ({p.pct}%)</small></span>
            </div>
          );
        })}
      </div>

      <div className="card">
        <h3>How she learns best (live, from {attempts.length} attempts)</h3>
        {mods.length === 0 ? <p>No data yet — this fills in as she plays.</p> : (
          <table className="dash-table">
            <thead><tr><th>Format</th><th>Attempts</th><th>Success</th></tr></thead>
            <tbody>
              {mods.map((m) => (
                <tr key={m.modality}>
                  <td>{MODALITY_LABELS[m.modality] || m.modality}</td>
                  <td>{m.total}</td>
                  <td>
                    <div className="row">
                      <div className="bar-track" style={{ maxWidth: 140 }}>
                        <div className="bar-fill" style={{ width: `${Math.round(m.rate * 100)}%` }} />
                      </div>
                      {Math.round(m.rate * 100)}%
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {mods.length > 0 && (
          <p><strong>Tip:</strong> when re-teaching something at home, lead with her top format above. The app already does this automatically when it remixes a missed concept.</p>
        )}
      </div>
    </div>
  );
}

function Struggles() {
  const { state } = useStore();
  const list = struggles(state.attempts);
  return (
    <div className="card">
      <h3>Consistent struggle areas</h3>
      <p><small>Concepts with 3+ tries and under 50% success. The app automatically re-teaches these in her strongest formats.</small></p>
      {list.length === 0 ? <p>None right now 🎉</p> : (
        <table className="dash-table">
          <thead><tr><th>Concept</th><th>Unit</th><th>Subject</th><th>Tries</th><th>Success</th></tr></thead>
          <tbody>
            {list.map((s) => (
              <tr key={s.conceptId}>
                <td><strong>{s.title}</strong></td>
                <td>{s.unit}</td>
                <td>{SUBJECTS[s.subject]?.label || s.subject}</td>
                <td>{s.total}</td>
                <td>{Math.round(s.rate * 100)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function Samples() {
  const { state } = useStore();
  const samples = [...state.samples].reverse();
  const [filter, setFilter] = useState("all");
  const shown = samples.filter((s) => filter === "all" || s.flag === filter);
  return (
    <div className="card">
      <div className="spread">
        <h3>Writing & spoken answers ({samples.length})</h3>
        <div className="row">
          {["all", "strong", "developing", "needs-support"].map((f) => (
            <button key={f} className={"btn-small" + (filter === f ? " btn-primary" : "")} onClick={() => setFilter(f)}>
              {f === "all" ? "All" : FLAG_LABELS[f][0]}
            </button>
          ))}
        </div>
      </div>
      {shown.length === 0 && <p>No samples yet.</p>}
      {shown.map((s, i) => (
        <div key={i} style={{ borderBottom: "2px solid #f0eafd", padding: "10px 0" }}>
          <div className="spread">
            <span className={"badge " + FLAG_LABELS[s.flag][1]}>{FLAG_LABELS[s.flag][0]}</span>
            <small>{s.kind === "dictation" ? "🎤 Spoken" : "✍️ Written"} · {s.conceptTitle} · {new Date(s.at).toLocaleDateString()}</small>
          </div>
          <p style={{ margin: "4px 0" }}><small><em>Prompt: {s.prompt}</em></small></p>
          <p style={{ margin: "4px 0", background: "var(--paper)", borderRadius: 10, padding: "8px 12px" }}>{s.text || "(empty)"}</p>
        </div>
      ))}
    </div>
  );
}

function Settings() {
  const { state, dispatch } = useStore();
  const s = state.settings;
  const set = (patch) => dispatch({ type: "UPDATE_SETTINGS", patch });
  return (
    <div className="card">
      <h3>Settings</h3>
      <div style={{ display: "grid", gap: 14 }}>
        <label className="spread">
          <span><strong>Progression mode</strong><br /><small>Linear = must master a unit before the next opens. Open = she can explore any topic.</small></span>
          <button className="btn-small btn-primary" onClick={() => set({ linearMode: !s.linearMode })}>
            {s.linearMode ? "Linear 🔒" : "Open exploration 🗺️"}
          </button>
        </label>
        <label className="spread">
          <span><strong>Big reward milestones</strong><br /><small>Unlock a big reward for each mastered concept, or only for whole units.</small></span>
          <button className="btn-small btn-primary" onClick={() => set({ milestoneBasis: s.milestoneBasis === "concept" ? "unit" : "concept" })}>
            Per {s.milestoneBasis}
          </button>
        </label>
        <label className="spread">
          <span><strong>Animations</strong><br /><small>Turn off for a calmer, low-stimulation screen.</small></span>
          <button className="btn-small btn-primary" onClick={() => set({ animations: !s.animations })}>
            {s.animations ? "On ✨" : "Off 🌙"}
          </button>
        </label>
        <label className="spread">
          <span><strong>Read-aloud speed</strong><br /><small>Slower can help comprehension.</small></span>
          <span className="row">
            <input type="range" min="0.6" max="1.3" step="0.05" value={s.ttsRate}
              onChange={(e) => set({ ttsRate: parseFloat(e.target.value) })} />
            {s.ttsRate.toFixed(2)}×
          </span>
        </label>
        <label className="spread">
          <span><strong>Focus chunk length</strong><br /><small>Minutes of activity before a movement break is offered.</small></span>
          <span className="row">
            <input type="range" min="4" max="12" step="1" value={s.chunkMinutes}
              onChange={(e) => set({ chunkMinutes: parseInt(e.target.value) })} />
            {s.chunkMinutes} min
          </span>
        </label>
        <label className="spread">
          <span><strong>Reset everything</strong><br /><small>Deletes all progress on this device. Cannot be undone.</small></span>
          <button className="btn-small" style={{ background: "#ffe6e6" }}
            onClick={() => { if (confirm("Really delete ALL progress and rewards?")) dispatch({ type: "RESET_ALL" }); }}>
            Reset
          </button>
        </label>
      </div>
      <p style={{ marginTop: 16 }}>
        <small>🔒 Privacy: everything lives in this browser on this device. Nothing is uploaded anywhere — no accounts, no tracking, no ads. To move to a new device, use Export and keep the file.</small>
      </p>
    </div>
  );
}

function ExportTab() {
  const { state } = useStore();
  const download = () => {
    const blob = new Blob([exportStateJson(state)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `crystal-quest-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };
  return (
    <div className="card">
      <h3>Export progress</h3>
      <div className="row">
        <button className="btn-primary" onClick={download}>⬇️ Download data (JSON)</button>
        <button className="btn-mint" onClick={() => window.print()}>🖨️ Print this report</button>
      </div>
      <p><small>Tip: open the Overview tab before printing — the whole dashboard prints nicely.</small></p>
    </div>
  );
}

export default function Dashboard({ onExit }) {
  const [tab, setTab] = useState("overview");
  const tabs = [["overview", "Overview"], ["struggles", "Struggles"], ["samples", "Writing samples"], ["settings", "Settings"], ["export", "Export"]];
  return (
    <PinGate>
      <div className="spread no-print">
        <button className="btn-small" onClick={onExit}>← Back to student view</button>
        <h1>👨‍👩‍👧 Parent dashboard</h1>
      </div>
      <div className="row no-print" style={{ marginBottom: 14 }}>
        {tabs.map(([id, label]) => (
          <button key={id} className={"btn-small" + (tab === id ? " btn-primary" : "")} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>
      {tab === "overview" && <Overview />}
      {tab === "struggles" && <Struggles />}
      {tab === "samples" && <Samples />}
      {tab === "settings" && <Settings />}
      {tab === "export" && <ExportTab />}
    </PinGate>
  );
}
