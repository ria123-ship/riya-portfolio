"use client";
import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Download } from "lucide-react";
import Section from "./Section";

const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// Synthetic data for demonstration only. Values are in thousands of rupees.
const REVENUE: Record<string, number[]> = {
  Software: [42, 45, 48, 52, 50, 58, 61, 63, 67, 70, 74, 80],
  Services: [30, 28, 33, 35, 38, 36, 40, 44, 43, 47, 49, 52],
  Training: [12, 15, 14, 18, 20, 19, 22, 21, 25, 24, 27, 30],
};
const ON_TIME = [88, 90, 87, 91, 92, 90, 93, 94, 92, 95, 94, 96]; // % of orders delivered on time
const PIE = ["rgb(56,189,248)", "rgb(99,102,241)", "rgb(148,163,184)"];

export default function Playground() {
  const [cat, setCat] = useState("All");
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(11);
  const [lo, hi] = from <= to ? [from, to] : [to, from];

  const { trend, kpi, seg, ops } = useMemo(() => {
    const keys = cat === "All" ? Object.keys(REVENUE) : [cat];
    const trend = M.map((m, i) => ({ month: m, revenue: keys.reduce((a, k) => a + REVENUE[k][i], 0), ontime: ON_TIME[i] })).slice(lo, hi + 1);
    const total = trend.reduce((a, r) => a + r.revenue, 0);
    const best = trend.reduce((a, r) => (r.revenue > a.revenue ? r : a), trend[0]);
    const seg = Object.keys(REVENUE).map((k) => ({ name: k, value: REVENUE[k].slice(lo, hi + 1).reduce((a, b) => a + b, 0) }));
    const avgOn = Math.round(trend.reduce((a, r) => a + r.ontime, 0) / trend.length);
    return { trend, seg, ops: trend, kpi: { total, avg: Math.round(total / trend.length), best: best.month, avgOn } };
  }, [cat, lo, hi]);

  const download = () => {
    const rows = ["Month,Revenue (INR thousand),On-time delivery (%)", ...trend.map((r) => `${r.month},${r.revenue},${r.ontime}`), "", "Synthetic demonstration data"];
    const url = URL.createObjectURL(new Blob([rows.join("\n")], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url; a.download = "sample-report.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Section id="playground" title="Analytics playground" lead="A working demo on synthetic data. Change the filters and every number and chart updates.">
      <div className="card grid gap-6 md:grid-cols-[220px_1fr]">
        <div>
          <label className="mb-1 block text-sm text-mu" htmlFor="pc">Category</label>
          <select id="pc" className="field" value={cat} onChange={(e) => setCat(e.target.value)}>
            {["All", ...Object.keys(REVENUE)].map((c) => <option key={c}>{c}</option>)}
          </select>
          <label className="mb-1 mt-3 block text-sm text-mu" htmlFor="pf">From: {M[lo]}</label>
          <input id="pf" type="range" min={0} max={11} value={from} onChange={(e) => setFrom(+e.target.value)} className="w-full" />
          <label className="mb-1 mt-3 block text-sm text-mu" htmlFor="pt">To: {M[hi]}</label>
          <input id="pt" type="range" min={0} max={11} value={to} onChange={(e) => setTo(+e.target.value)} className="w-full" />
          <button onClick={download} className="btn mt-5 w-full"><Download size={16} /> Sample report (CSV)</button>
          <p className="mt-3 text-xs text-mu">Synthetic data for demonstration only. It is not from any employer or client.</p>
        </div>
        <div>
          <div className="mb-5 grid gap-3 sm:grid-cols-4">
            {[["Revenue", `₹${kpi.total}k`], ["Average per month", `₹${kpi.avg}k`], ["Best month", kpi.best], ["On-time delivery", `${kpi.avgOn}%`]].map(([l, v]) => (
              <div key={l} className="rounded-xl border border-line p-3"><p className="text-xs text-mu">{l}</p><p className="text-xl font-extrabold">{v}</p></div>
            ))}
          </div>
          <p className="mb-1 text-sm font-bold">Monthly revenue trend</p>
          <div className="h-52" role="img" aria-label="Line chart of monthly revenue">
            <ResponsiveContainer><LineChart data={trend}><CartesianGrid stroke="rgba(148,163,184,.2)" /><XAxis dataKey="month" stroke="rgb(148,163,184)" fontSize={12} /><YAxis stroke="rgb(148,163,184)" fontSize={12} /><Tooltip contentStyle={{ background: "#111827", border: "1px solid #334155", color: "#F8FAFC" }} /><Line type="monotone" dataKey="revenue" stroke="rgb(56,189,248)" strokeWidth={2.5} dot={false} /></LineChart></ResponsiveContainer>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="mb-1 text-sm font-bold">Customer segments (revenue share)</p>
              <div className="h-44" role="img" aria-label="Pie chart of revenue by segment">
                <ResponsiveContainer><PieChart><Pie data={seg} dataKey="value" nameKey="name" innerRadius={38} outerRadius={70}>{seg.map((_, i) => <Cell key={i} fill={PIE[i]} />)}</Pie><Tooltip contentStyle={{ background: "#111827", border: "1px solid #334155", color: "#F8FAFC" }} /></PieChart></ResponsiveContainer>
              </div>
              <p className="text-xs text-mu">{seg.map((s, i) => <span key={s.name} className="mr-3"><span style={{ color: PIE[i] }}>●</span> {s.name}</span>)}</p>
            </div>
            <div>
              <p className="mb-1 text-sm font-bold">Operational performance (on-time %)</p>
              <div className="h-44" role="img" aria-label="Bar chart of on-time delivery">
                <ResponsiveContainer><BarChart data={ops}><CartesianGrid stroke="rgba(148,163,184,.2)" /><XAxis dataKey="month" stroke="rgb(148,163,184)" fontSize={11} /><YAxis domain={[80, 100]} stroke="rgb(148,163,184)" fontSize={11} /><Tooltip contentStyle={{ background: "#111827", border: "1px solid #334155", color: "#F8FAFC" }} /><Bar dataKey="ontime" fill="rgb(99,102,241)" radius={[3, 3, 0, 0]} /></BarChart></ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
