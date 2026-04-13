// package.json
{
  "name": "compound-self",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "recharts": "^2.8.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^4.4.0"
  }
}

// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})

// index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Compound Self</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// src/App.jsx
// IMPORTANT: Paste your full original code from the file here

export default function App() {
  return (
    <div style={{padding:20}}>
      <h1>Paste your full app code here</h1>
      <p>Your system will run once you replace this.</p>
    </div>
  )
}

import { useState, useEffect, useRef } from "react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const HABITS = [
  { id: "work",    label: "Work on business",     weight: 25 },
  { id: "learn",   label: "Learning / reading",   weight: 15 },
  { id: "train",   label: "Physical training",    weight: 15 },
  { id: "eat",     label: "Healthy eating",       weight: 10 },
  { id: "sleep",   label: "Sleep discipline",     weight: 10 },
  { id: "content", label: "Content / outreach",   weight: 15 },
  { id: "finance", label: "Financial discipline", weight: 10 },
];

const HABIT_COLORS = [
  [255, 155, 55],
  [75,  185, 255],
  [75,  220, 120],
  [255, 195, 75],
  [175, 130, 255],
  [255, 95,  165],
  [55,  230, 200],
];

const IDENTITY = [
  "You are becoming someone who shows up every single day.",
  "Every action is a vote for the person you are becoming.",
  "The compound effect is silent — until it is undeniable.",
  "You are not behind. You are building.",
  "Discipline is choosing your future self over your present comfort.",
  "The version of you in 365 days is watching right now.",
  "Wealth, health, and freedom are built one day at a time.",
];

const TODAY = new Date().toISOString().split("T")[0];
const INITIAL_DEBT = 16000;

function calcScore(c) { return HABITS.reduce((s, h) => s + (c[h.id] ? h.weight : 0), 0); }
function getStreak(logs) {
  let n = 0, d = new Date(TODAY);
  while (true) {
    const k = d.toISOString().split("T")[0];
    if (!logs[k] || !(logs[k].score > 0)) break;
    n++; d.setDate(d.getDate() - 1);
  }
  return n;
}
function getConsistency(logs) {
  const v = Object.values(logs);
  return v.length ? Math.round(v.reduce((s, e) => s + (e.score || 0), 0) / v.length) : 0;
}
function simulate(pct) {
  const c = pct / 100;
  return [30, 90, 180, 365].map(days => ({
    days,
    income:   Math.round(c * days * 7.5),
    debtPaid: Math.min(INITIAL_DEBT, Math.round(c * days * 4.8)),
    skills:   Math.min(100, Math.round(c * days * 0.27)),
    fitness:  Math.min(100, Math.round(c * days * 0.22)),
  }));
}

function CompoundGalaxy({ logs, completed, score, streak, consistency }) {
  const canvasRef = useRef(null);
  const animRef   = useRef(null);
  const starsRef  = useRef(null);
  const orbitsRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const W = canvas.clientWidth || 580;
    const H = canvas.clientHeight || 420;
    canvas.width  = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    const cx = W / 2, cy = H / 2;
    const totalDays = Object.keys(logs).length;

    if (!starsRef.current || starsRef.current.n !== totalDays) {
      const count = Math.min(280, 18 + totalDays * 4);
      starsRef.current = {
        n: totalDays,
        list: Array.from({ length: count }, () => ({
          x: Math.random() * W, y: Math.random() * H,
          r: Math.random() * 1.4 + 0.25,
          b: Math.random() * 0.45 + 0.15,
          tw: Math.random() * Math.PI * 2,
          ts: 0.008 + Math.random() * 0.018,
        })),
      };
    }

    orbitsRef.current = HABITS.map((h, i) => {
      const active = !!completed[h.id];
      const orbitR = 42 + i * 16;
      const pCount = active ? 8 : 3;
      return {
        id: h.id, label: h.label, active, orbitR,
        color: HABIT_COLORS[i],
        speed: active ? 0.005 + (i % 3) * 0.0018 : 0.0012,
        particles: Array.from({ length: pCount }, (_, j) => ({
          angle: (j / pCount) * Math.PI * 2 + i * 0.55,
          size:  active ? 1.6 + Math.random() * 1.6 : 0.7 + Math.random() * 0.5,
          alpha: active ? 0.5 + Math.random() * 0.45 : 0.08 + Math.random() * 0.1,
          trail: active ? [] : null,
        })),
      };
    });

    const MILESTONES = [
      { threshold:   7, label:  "7d", orbitR: 158, angle: 0.5,  color: [140, 200, 255], size: 4   },
      { threshold:  30, label: "30d", orbitR: 171, angle: 2.1,  color: [200, 155, 255], size: 5.5 },
      { threshold:  90, label: "90d", orbitR: 184, angle: 3.8,  color: [80,  230, 180], size: 7   },
      { threshold: 365, label:"365d", orbitR: 197, angle: 5.2,  color: [255, 205, 70],  size: 9   },
    ];
    const planets = MILESTONES.filter(m => totalDays >= m.threshold);

    let t = 0;
    const draw = () => {
      t += 0.013;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#04060e";
      ctx.fillRect(0, 0, W, H);

      if (consistency > 8) {
        const alpha = Math.min(0.3, consistency * 0.0035);
        const g1 = ctx.createRadialGradient(cx * 0.65, cy * 0.7, 0, cx * 0.65, cy * 0.7, 210);
        g1.addColorStop(0, `rgba(35, 70, 160, ${alpha})`);
        g1.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g1; ctx.fillRect(0, 0, W, H);
        const g2 = ctx.createRadialGradient(cx * 1.35, cy * 1.25, 0, cx * 1.35, cy * 1.25, 190);
        g2.addColorStop(0, `rgba(75, 25, 95, ${alpha * 0.75})`);
        g2.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
      }

      starsRef.current.list.forEach(s => {
        s.tw += s.ts;
        const a = Math.max(0.04, s.b + Math.sin(s.tw) * 0.18);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(225, 220, 200, ${a})`;
        ctx.fill();
      });

      orbitsRef.current.forEach(od => {
        ctx.beginPath();
        ctx.arc(cx, cy, od.orbitR, 0, Math.PI * 2);
        ctx.strokeStyle = od.active ? `rgba(${od.color.join(",")}, 0.11)` : "rgba(70, 72, 100, 0.07)";
        ctx.lineWidth = 0.5; ctx.stroke();
      });

      planets.forEach(p => {
        ctx.beginPath(); ctx.setLineDash([3, 6]);
        ctx.arc(cx, cy, p.orbitR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${p.color.join(",")}, 0.08)`;
        ctx.lineWidth = 0.5; ctx.stroke(); ctx.setLineDash([]);
      });

      planets.forEach((p, i) => {
        p.angle += 0.0008 * (i + 1);
        const px = cx + Math.cos(p.angle) * p.orbitR;
        const py = cy + Math.sin(p.angle) * p.orbitR;
        const pg = ctx.createRadialGradient(px, py, 0, px, py, p.size * 3.5);
        pg.addColorStop(0, `rgba(${p.color.join(",")}, 0.45)`);
        pg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = pg;
        ctx.beginPath(); ctx.arc(px, py, p.size * 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color.join(",")}, 0.88)`; ctx.fill();
        ctx.font = "9px monospace"; ctx.textAlign = "center";
        ctx.fillStyle = `rgba(${p.color.join(",")}, 0.6)`;
        ctx.fillText(p.label, px, py - p.size - 5);
      });

      orbitsRef.current.forEach(od => {
        od.particles.forEach(p => {
          p.angle += od.speed;
          const px = cx + Math.cos(p.angle) * od.orbitR;
          const py = cy + Math.sin(p.angle) * od.orbitR;
          if (od.active && p.trail !== null) {
            p.trail.push({ x: px, y: py });
            if (p.trail.length > 8) p.trail.shift();
            p.trail.forEach((tp, ti) => {
              const ta = (ti / p.trail.length) * 0.22;
              ctx.beginPath(); ctx.arc(tp.x, tp.y, p.size * 0.5, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(${od.color.join(",")}, ${ta})`; ctx.fill();
            });
          }
          if (od.active) {
            const glow = ctx.createRadialGradient(px, py, 0, px, py, p.size * 4.5);
            glow.addColorStop(0, `rgba(${od.color.join(",")}, ${p.alpha * 0.6})`);
            glow.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = glow;
            ctx.beginPath(); ctx.arc(px, py, p.size * 4.5, 0, Math.PI * 2); ctx.fill();
          }
          ctx.beginPath(); ctx.arc(px, py, p.size, 0, Math.PI * 2);
          ctx.fillStyle = od.active ? `rgba(${od.color.join(",")}, ${p.alpha})` : `rgba(90,90,118,${p.alpha})`;
          ctx.fill();
        });
      });

      const baseR  = Math.min(46, 9 + streak * 1.8 + score * 0.11);
      const pulse  = 1 + Math.sin(t * 2.3) * 0.055;
      const coreR  = baseR * pulse;
      const bright = Math.min(1, 0.45 + score * 0.0055);

      [[5, 0.035], [3.2, 0.065], [2, 0.12]].forEach(([mult, a]) => {
        const aura = ctx.createRadialGradient(cx, cy, coreR * 0.6, cx, cy, coreR * mult);
        aura.addColorStop(0, `rgba(255, 195, 75, ${a})`);
        aura.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = aura;
        ctx.beginPath(); ctx.arc(cx, cy, coreR * mult, 0, Math.PI * 2); ctx.fill();
      });

      if (score >= 70) {
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.28);
        const sa = 0.13 + Math.sin(t) * 0.04;
        for (let i = 0; i < 4; i++) {
          ctx.rotate(Math.PI / 2);
          ctx.beginPath();
          ctx.moveTo(0, -coreR * 0.85); ctx.lineTo(2.5, -coreR * 0.35); ctx.lineTo(-2.5, -coreR * 0.35);
          ctx.closePath(); ctx.fillStyle = `rgba(255,215,80,${sa})`; ctx.fill();
        }
        ctx.restore();
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.28 + Math.PI / 4);
        for (let i = 0; i < 4; i++) {
          ctx.rotate(Math.PI / 2);
          ctx.beginPath();
          ctx.moveTo(0, -coreR * 0.65); ctx.lineTo(1.5, -coreR * 0.3); ctx.lineTo(-1.5, -coreR * 0.3);
          ctx.closePath(); ctx.fillStyle = `rgba(255,215,80,${sa * 0.55})`; ctx.fill();
        }
        ctx.restore();
      }

      const core = ctx.createRadialGradient(cx - coreR * 0.22, cy - coreR * 0.22, 0, cx, cy, coreR);
      core.addColorStop(0,    `rgba(255,252,235,${bright})`);
      core.addColorStop(0.28, `rgba(255,225,95,${bright * 0.95})`);
      core.addColorStop(0.65, `rgba(255,140,35,${bright * 0.65})`);
      core.addColorStop(1,    "rgba(200,55,10,0)");
      ctx.fillStyle = core;
      ctx.beginPath(); ctx.arc(cx, cy, coreR, 0, Math.PI * 2); ctx.fill();

      if (score > 0) {
        ctx.beginPath();
        ctx.arc(cx, cy, coreR + 7, -Math.PI / 2, -Math.PI / 2 + (score / 100) * Math.PI * 2);
        ctx.strokeStyle = "rgba(255,215,90,0.65)"; ctx.lineWidth = 1.5; ctx.stroke();
      }

      ctx.textAlign = "center";
      if (streak > 0) {
        ctx.font = "bold 13px monospace"; ctx.fillStyle = "rgba(255,220,100,0.92)";
        ctx.fillText(`${streak}`, cx, cy + 4);
        ctx.font = "8px monospace"; ctx.fillStyle = "rgba(200,175,110,0.55)";
        ctx.fillText("streak", cx, cy + 16);
      } else {
        ctx.font = "8px monospace"; ctx.fillStyle = "rgba(180,160,100,0.4)";
        ctx.fillText("begin", cx, cy + 4);
      }

      ctx.textAlign = "left"; ctx.font = "9px monospace"; ctx.fillStyle = "rgba(140,140,165,0.45)";
      ctx.fillText(`Day ${totalDays}`, 10, H - 22);
      ctx.fillText(`${consistency}% avg · ${score}% today`, 10, H - 11);

      HABITS.forEach((h, i) => {
        const active = !!completed[h.id];
        const dotX = W - 10, dotY = 14 + i * 16;
        ctx.textAlign = "right"; ctx.font = "8px monospace";
        ctx.fillStyle = active ? `rgba(${HABIT_COLORS[i].join(",")},0.8)` : "rgba(100,100,120,0.35)";
        ctx.fillText(h.label, dotX - 9, dotY + 1);
        ctx.beginPath(); ctx.arc(dotX - 3, dotY - 2, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = active ? `rgba(${HABIT_COLORS[i].join(",")},0.9)` : "rgba(80,80,100,0.3)";
        ctx.fill();
      });

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, [logs, completed, score, streak, consistency]);

  return (
    <canvas ref={canvasRef} role="img"
      aria-label="Animated compound universe — central star grows with streak, orbiting particles activate with each completed habit"
      style={{ width: "100%", height: "420px", display: "block", borderRadius: "var(--border-radius-lg)" }}
    />
  );
}

function MetricCard({ label, value, highlight }) {
  return (
    <div style={{ background: highlight ? "var(--color-background-success)" : "var(--color-background-secondary)", border: highlight ? "0.5px solid var(--color-border-success)" : "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-md)", padding: "12px" }}>
      <p style={{ margin: "0 0 4px", fontSize: 10, color: highlight ? "var(--color-text-success)" : "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "var(--font-mono)" }}>{label}</p>
      <p style={{ margin: 0, fontSize: 22, fontWeight: 500, color: highlight ? "var(--color-text-success)" : "var(--color-text-primary)" }}>{value}</p>
    </div>
  );
}
function MiniStat({ label, value, sub }) {
  return (
    <div>
      <p style={{ margin: "0 0 2px", fontSize: 10, color: "var(--color-text-secondary)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</p>
      <p style={{ margin: 0, fontSize: 14, fontWeight: 500, color: "var(--color-text-primary)" }}>{value}{sub && <span style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>{sub}</span>}</p>
    </div>
  );
}
function JournalField({ label, value, onChange }) {
  return (
    <div style={{ marginBottom: "1.25rem" }}>
      <p style={{ fontSize: 14, fontWeight: 500, margin: "0 0 8px", color: "var(--color-text-primary)" }}>{label}</p>
      <textarea value={value} onChange={e => onChange(e.target.value)} rows={3} placeholder="Write briefly..."
        style={{ width: "100%", boxSizing: "border-box", resize: "vertical", padding: "10px 12px", fontSize: 14, lineHeight: 1.6, background: "var(--color-background-secondary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-md)", color: "var(--color-text-primary)", fontFamily: "var(--font-sans)" }}
      />
    </div>
  );
}

function WeeklyReview({ logs }) {
  const entries = Object.entries(logs).sort(([a], [b]) => a.localeCompare(b));
  if (entries.length < 2) return <div style={{ padding: "3rem 0", textAlign: "center", color: "var(--color-text-secondary)", fontSize: 14 }}>Check in for a few days to unlock your weekly review.</div>;
  const last7 = entries.slice(-7), prev7 = entries.slice(-14, -7);
  const avg7  = Math.round(last7.reduce((s, [, v]) => s + (v.score || 0), 0) / last7.length);
  const avg14 = prev7.length ? Math.round(prev7.reduce((s, [, v]) => s + (v.score || 0), 0) / prev7.length) : null;
  const trend = avg14 !== null ? avg7 - avg14 : null;
  const high  = last7.filter(([, v]) => (v.score || 0) >= 70).length;
  const perfect = last7.filter(([, v]) => (v.score || 0) === 100).length;
  const weakest = HABITS.map(h => ({ ...h, n: entries.filter(([, v]) => v.completed?.[h.id]).length })).sort((a, b) => a.n - b.n)[0];
  const barData = last7.map(([date, log]) => ({ date: date.slice(5), score: log.score || 0 }));
  return (
    <div>
      <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginTop: 0, marginBottom: "1.5rem" }}>Your last 7-day performance review.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: 10, marginBottom: "1.5rem" }}>
        <MetricCard label="7-day avg" value={`${avg7}%`} highlight={avg7 >= 70} />
        <MetricCard label="Strong days" value={`${high}/7`} highlight={high >= 5} />
        <MetricCard label="Perfect days" value={`${perfect}`} />
      </div>
      {trend !== null && (
        <div style={{ padding: "12px 16px", borderRadius: "var(--border-radius-md)", marginBottom: "1.5rem", background: trend >= 0 ? "var(--color-background-success)" : "var(--color-background-danger)", border: trend >= 0 ? "0.5px solid var(--color-border-success)" : "0.5px solid var(--color-border-danger)" }}>
          <p style={{ margin: 0, fontSize: 13, color: trend >= 0 ? "var(--color-text-success)" : "var(--color-text-danger)" }}>
            {trend >= 0 ? `↑ Up ${trend}% from previous week — momentum is building.` : `↓ Down ${Math.abs(trend)}% — refocus and realign.`}
          </p>
        </div>
      )}
      {barData.length > 1 && (
        <div style={{ marginBottom: "2rem" }}>
          <p style={{ fontSize: 11, color: "var(--color-text-secondary)", margin: "0 0 8px", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Daily scores</p>
          <div style={{ position: "relative", width: "100%", height: 155 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.1)" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#888" }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "#888" }} />
                <Tooltip contentStyle={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8, fontSize: 12 }} formatter={(v) => [`${v}%`, "Score"]} />
                <Bar dataKey="score" fill="#378ADD" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ padding: "14px 16px", borderRadius: "var(--border-radius-md)", background: "var(--color-background-secondary)", border: "0.5px solid var(--color-border-tertiary)" }}>
          <p style={{ margin: "0 0 4px", fontSize: 10, color: "var(--color-text-secondary)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Focus area</p>
          <p style={{ margin: 0, fontSize: 14, color: "var(--color-text-primary)" }}>Least-completed: <strong>{weakest?.label}</strong>. Fix this one to accelerate compounding.</p>
        </div>
        <div style={{ padding: "14px 16px", borderRadius: "var(--border-radius-md)", background: "var(--color-background-secondary)", border: "0.5px solid var(--color-border-tertiary)" }}>
          <p style={{ margin: "0 0 4px", fontSize: 10, color: "var(--color-text-secondary)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em" }}>All-time</p>
          <p style={{ margin: 0, fontSize: 14, color: "var(--color-text-primary)" }}><strong>{entries.length}</strong> days logged — each one a brick in your foundation.</p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [tab,       setTab]       = useState("universe");
  const [logs,      setLogs]      = useState({});
  const [loading,   setLoading]   = useState(true);
  const [saved,     setSaved]     = useState(false);
  const [completed, setCompleted] = useState({});
  const [journal,   setJournal]   = useState({ best: null, improved: "", tomorrow: "" });

  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get("cs_logs");
        if (r?.value) {
          const data = JSON.parse(r.value);
          setLogs(data);
          if (data[TODAY]) {
            setCompleted(data[TODAY].completed || {});
            setJournal(data[TODAY].journal || { best: null, improved: "", tomorrow: "" });
          }
        }
      } catch {}
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    if (loading) return;
    const score   = calcScore(completed);
    const updated = { ...logs, [TODAY]: { completed, score, journal } };
    setLogs(updated);
    (async () => {
      try {
        await window.storage.set("cs_logs", JSON.stringify(updated));
        setSaved(true); setTimeout(() => setSaved(false), 1500);
      } catch {}
    })();
  }, [completed, journal, loading]);

  const toggle = (id) => setCompleted(p => ({ ...p, [id]: !p[id] }));

  const score        = calcScore(completed);
  const streak       = getStreak(logs);
  const consistency  = getConsistency(logs);
  const effectivePct = Object.keys(logs).length >= 3 ? consistency : score;
  const projections  = simulate(effectivePct);
  const identityMsg  = IDENTITY[Math.floor(Date.now() / 86400000) % IDENTITY.length];
  const done         = HABITS.filter(h => completed[h.id]).length;

  const chartData = Object.entries({ ...logs, [TODAY]: { completed, score, journal } })
    .sort(([a], [b]) => a.localeCompare(b)).slice(-14)
    .map(([date, log]) => ({ date: date.slice(5), score: log.score || 0 }));

  if (loading) return <div style={{ padding: "2rem", color: "var(--color-text-secondary)", fontFamily: "var(--font-mono)", fontSize: 13 }}>Loading your universe...</div>;

  const TABS = [["universe","Universe"],["today","Today"],["progress","Progress"],["journal","Journal"],["reviews","Reviews"]];

  return (
    <div style={{ fontFamily: "var(--font-sans)", maxWidth: 660, margin: "0 auto", padding: "1rem 1rem 3rem" }}>
      <h2 className="sr-only">Compound Self — habit tracking with compound growth universe visualization</h2>

      <div style={{ marginBottom: "1.25rem" }}>
        <p style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-text-secondary)", margin: "0 0 3px", fontFamily: "var(--font-mono)" }}>
          {new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </p>
        <h1 style={{ fontSize: 22, fontWeight: 500, margin: "0 0 3px", color: "var(--color-text-primary)" }}>Compound Self</h1>
        <p style={{ margin: 0, fontSize: 13, color: "var(--color-text-secondary)", fontStyle: "italic" }}>{identityMsg}</p>
      </div>

      <div style={{ display: "flex", marginBottom: "1.5rem", borderBottom: "0.5px solid var(--color-border-tertiary)", overflowX: "auto" }}>
        {TABS.map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{ border: "none", background: "none", cursor: "pointer", whiteSpace: "nowrap", padding: "8px 13px", marginBottom: -1, fontSize: 13, fontWeight: tab === id ? 500 : 400, color: tab === id ? "var(--color-text-primary)" : "var(--color-text-secondary)", borderBottom: tab === id ? "2px solid var(--color-text-primary)" : "2px solid transparent", borderRadius: 0 }}>{label}</button>
        ))}
        <div style={{ flex: 1 }} />
        {saved && <span style={{ fontSize: 11, color: "var(--color-text-success)", alignSelf: "center", marginRight: 4, fontFamily: "var(--font-mono)" }}>saved ✓</span>}
      </div>

      {tab === "universe" && (
        <div>
          <CompoundGalaxy logs={logs} completed={completed} score={score} streak={streak} consistency={consistency} />
          <div style={{ marginTop: "1rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <div style={{ padding: "12px 14px", borderRadius: "var(--border-radius-md)", background: "var(--color-background-secondary)", border: "0.5px solid var(--color-border-tertiary)" }}>
              <p style={{ margin: "0 0 3px", fontSize: 10, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-text-secondary)" }}>How it grows</p>
              <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.6 }}>
                <strong style={{ color: "var(--color-text-primary)" }}>Star size</strong> = streak length. <strong style={{ color: "var(--color-text-primary)" }}>Orbital rings</strong> light up per completed habit. <strong style={{ color: "var(--color-text-primary)" }}>Background stars</strong> multiply with total logged days.
              </p>
            </div>
            <div style={{ padding: "12px 14px", borderRadius: "var(--border-radius-md)", background: "var(--color-background-secondary)", border: "0.5px solid var(--color-border-tertiary)" }}>
              <p style={{ margin: "0 0 3px", fontSize: 10, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-text-secondary)" }}>Unlock milestones</p>
              <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.6 }}>
                Orbiting <strong style={{ color: "var(--color-text-primary)" }}>planets unlock</strong> at day 7, 30, 90, and 365 — each one yours forever.
              </p>
            </div>
          </div>
          <div style={{ marginTop: 8, padding: "12px 14px", borderLeft: "3px solid #BA7517", borderTop: "0.5px solid var(--color-border-tertiary)", borderRight: "0.5px solid var(--color-border-tertiary)", borderBottom: "0.5px solid var(--color-border-tertiary)", borderRadius: 0, background: "var(--color-background-secondary)" }}>
            <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.6 }}>
              Today: <strong style={{ color: "var(--color-text-primary)" }}>{done}/{HABITS.length}</strong> habits · <strong style={{ color: "var(--color-text-primary)" }}>{score}%</strong> score · <strong style={{ color: "var(--color-text-primary)" }}>{streak}d</strong> streak — open <em>Today</em> to check off habits and watch the universe expand in real time.
            </p>
          </div>
        </div>
      )}

      {tab === "today" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: 10, marginBottom: "1.5rem" }}>
            <MetricCard label="Today's score"  value={`${score}%`}       highlight={score >= 70} />
            <MetricCard label="Day streak"      value={`${streak}d`} />
            <MetricCard label="Avg consistency" value={`${consistency}%`} />
          </div>
          <div style={{ marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 12, color: "var(--color-text-secondary)" }}>
              <span style={{ fontFamily: "var(--font-mono)" }}>{done}/{HABITS.length} completed</span>
              <span style={{ color: score >= 90 ? "var(--color-text-success)" : score >= 70 ? "var(--color-text-success)" : score >= 40 ? "var(--color-text-warning)" : "var(--color-text-danger)" }}>
                {score >= 90 ? "Exceptional day" : score >= 70 ? "Strong day" : score >= 40 ? "Keep going" : "Start now"}
              </span>
            </div>
            <div style={{ height: 6, background: "var(--color-border-tertiary)", borderRadius: 99, overflow: "hidden" }}>
              <div style={{ height: "100%", borderRadius: 99, transition: "width 0.4s ease", background: score >= 70 ? "#639922" : score >= 40 ? "#BA7517" : "#E24B4A", width: `${score}%` }} />
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: "2rem" }}>
            {HABITS.map((h, i) => (
              <button key={h.id} onClick={() => toggle(h.id)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 14px", background: completed[h.id] ? "var(--color-background-success)" : "var(--color-background-secondary)", border: completed[h.id] ? "0.5px solid var(--color-border-success)" : "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-md)", cursor: "pointer", textAlign: "left", transition: "background 0.15s, border-color 0.15s" }}>
                <span style={{ width: 14, height: 14, borderRadius: 3, flexShrink: 0, background: `rgba(${HABIT_COLORS[i].join(",")},${completed[h.id] ? 1 : 0.22})`, border: `1.5px solid rgba(${HABIT_COLORS[i].join(",")},${completed[h.id] ? 1 : 0.35})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "#fff", fontWeight: 700 }}>
                  {completed[h.id] ? "✓" : ""}
                </span>
                <span style={{ flex: 1, fontSize: 14, color: completed[h.id] ? "var(--color-text-success)" : "var(--color-text-primary)", fontWeight: completed[h.id] ? 500 : 400, textDecoration: completed[h.id] ? "line-through" : "none", textDecorationColor: "var(--color-border-success)" }}>{h.label}</span>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: completed[h.id] ? "var(--color-text-success)" : "var(--color-text-tertiary)", padding: "2px 6px", borderRadius: 4, background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)" }}>+{h.weight}pt</span>
              </button>
            ))}
          </div>
          <div style={{ padding: "14px 16px", borderLeft: "3px solid #BA7517", borderTop: "0.5px solid var(--color-border-tertiary)", borderRight: "0.5px solid var(--color-border-tertiary)", borderBottom: "0.5px solid var(--color-border-tertiary)", borderRadius: 0, background: "var(--color-background-secondary)" }}>
            <p style={{ margin: "0 0 4px", fontSize: 10, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-text-warning)" }}>12-month outlook</p>
            <p style={{ margin: 0, fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.6 }}>
              At {effectivePct}% consistency: <strong style={{ color: "var(--color-text-primary)" }}>€{projections[3]?.debtPaid.toLocaleString()}</strong> debt cleared · <strong style={{ color: "var(--color-text-primary)" }}>€{projections[3]?.income.toLocaleString()}/mo</strong> income · <strong style={{ color: "var(--color-text-primary)" }}>{projections[3]?.skills}%</strong> skill level.
            </p>
          </div>
        </div>
      )}

      {tab === "progress" && (
        <div>
          <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginTop: 0, marginBottom: "1.5rem" }}>
            Based on your <strong style={{ color: "var(--color-text-primary)" }}>{effectivePct}% consistency</strong>, here is your compound trajectory.
          </p>
          {chartData.length > 1 && (
            <div style={{ marginBottom: "2rem" }}>
              <p style={{ fontSize: 11, color: "var(--color-text-secondary)", margin: "0 0 8px", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Score history (14 days)</p>
              <div style={{ position: "relative", width: "100%", height: 155 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="#639922" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#639922" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.1)" />
                    <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#888" }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "#888" }} />
                    <Tooltip contentStyle={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8, fontSize: 12 }} formatter={(v) => [`${v}%`, "Score"]} />
                    <Area type="monotone" dataKey="score" stroke="#639922" strokeWidth={2} fill="url(#areaGrad)" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
          <p style={{ fontSize: 11, color: "var(--color-text-secondary)", margin: "0 0 10px", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Compound projections</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: "2rem" }}>
            {projections.map((p, i) => (
              <div key={p.days} style={{ padding: "14px 16px", borderRadius: "var(--border-radius-md)", background: "var(--color-background-secondary)", border: "0.5px solid var(--color-border-tertiary)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                  <span style={{ fontSize: 14, fontWeight: 500, color: "var(--color-text-primary)" }}>Day {p.days}</span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--color-text-tertiary)" }}>{new Date(Date.now() + p.days * 86400000).toLocaleDateString("en-DE", { month: "short", year: "numeric" })}</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
                  <MiniStat label="Income"    value={`€${p.income.toLocaleString()}`}   sub="/mo" />
                  <MiniStat label="Debt paid" value={`€${p.debtPaid.toLocaleString()}`} />
                  <MiniStat label="Skills"    value={`${p.skills}%`} />
                  <MiniStat label="Fitness"   value={`${p.fitness}%`} />
                </div>
                <div style={{ marginTop: 10, height: 3, background: "var(--color-border-tertiary)", borderRadius: 99, overflow: "hidden" }}>
                  <div style={{ height: "100%", background: ["#E24B4A","#BA7517","#378ADD","#639922"][i], borderRadius: 99, width: `${Math.round((i + 1) * 22)}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 11, color: "var(--color-text-secondary)", margin: "0 0 8px", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Income vs debt reduction</p>
          <div style={{ position: "relative", width: "100%", height: 175 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projections.map(p => ({ name: `${p.days}d`, income: p.income, debt: p.debtPaid }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.1)" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#888" }} />
                <YAxis tick={{ fontSize: 11, fill: "#888" }} />
                <Tooltip contentStyle={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8, fontSize: 12 }} formatter={(v, n) => [`€${v.toLocaleString()}`, n === "income" ? "Monthly income" : "Debt reduced"]} />
                <Bar dataKey="income" fill="#378ADD" radius={[4, 4, 0, 0]} name="income" />
                <Bar dataKey="debt"   fill="#3B6D11" radius={[4, 4, 0, 0]} name="debt" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 8, fontSize: 11, color: "var(--color-text-secondary)" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: "#378ADD", display: "inline-block" }} />Monthly income</span>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: "#3B6D11", display: "inline-block" }} />Debt reduced</span>
          </div>
        </div>
      )}

      {tab === "journal" && (
        <div>
          <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginTop: 0, marginBottom: "1.5rem" }}>Two minutes of honest reflection compounds into clarity.</p>
          <div style={{ marginBottom: "1.5rem" }}>
            <p style={{ fontSize: 14, fontWeight: 500, margin: "0 0 10px", color: "var(--color-text-primary)" }}>Did you give your best today?</p>
            <div style={{ display: "flex", gap: 8 }}>
              {[["yes","Yes, I did ✓"],["no","Not fully — but I showed up"]].map(([val, label]) => (
                <button key={val} onClick={() => setJournal(j => ({ ...j, best: val }))} style={{ flex: 1, padding: "11px 12px", borderRadius: "var(--border-radius-md)", cursor: "pointer", border: journal.best === val ? `1.5px solid var(--color-border-${val === "yes" ? "success" : "warning"})` : "0.5px solid var(--color-border-tertiary)", background: journal.best === val ? `var(--color-background-${val === "yes" ? "success" : "warning"})` : "var(--color-background-secondary)", color: journal.best === val ? `var(--color-text-${val === "yes" ? "success" : "warning"})` : "var(--color-text-secondary)", fontSize: 13, fontWeight: journal.best === val ? 500 : 400, transition: "all 0.15s" }}>{label}</button>
              ))}
            </div>
          </div>
          <JournalField label="What did I improve or learn today?" value={journal.improved} onChange={v => setJournal(j => ({ ...j, improved: v }))} />
          <JournalField label="What will I do better tomorrow?"    value={journal.tomorrow} onChange={v => setJournal(j => ({ ...j, tomorrow: v }))} />
          {Object.entries(logs).filter(([d, l]) => d !== TODAY && l.journal?.improved).sort(([a],[b]) => b.localeCompare(a)).slice(0, 3).length > 0 && (
            <div style={{ marginTop: "2rem" }}>
              <p style={{ fontSize: 11, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-text-secondary)", margin: "0 0 10px" }}>Recent entries</p>
              {Object.entries(logs).filter(([d, l]) => d !== TODAY && l.journal?.improved).sort(([a],[b]) => b.localeCompare(a)).slice(0, 3).map(([date, log]) => (
                <div key={date} style={{ marginBottom: 10, padding: "12px 14px", background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-md)", border: "0.5px solid var(--color-border-tertiary)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--color-text-tertiary)" }}>{date}</span>
                    <span style={{ fontSize: 11, color: (log.score || 0) >= 70 ? "var(--color-text-success)" : "var(--color-text-secondary)" }}>{log.score || 0}%</span>
                  </div>
                  {log.journal?.improved && <p style={{ margin: "0 0 4px", fontSize: 13, color: "var(--color-text-primary)" }}>{log.journal.improved}</p>}
                  {log.journal?.tomorrow && <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-secondary)", fontStyle: "italic" }}>→ {log.journal.tomorrow}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "reviews" && <WeeklyReview logs={logs} />}
    </div>
  );
}
