"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Section from "./Section";
import { categories, projects, type Category, type Project } from "@/content/site";

const stateLabel = { planned: "Planned", "in-progress": "In progress", done: "Implemented" } as const;

function Card({ p }: { p: Project }) {
  return (
    <motion.article layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="card flex flex-col gap-3">
      <p className="text-xs font-bold text-a">{p.category} · {p.status}</p>
      <h3 className="text-lg font-bold">{p.title}</h3>
      <p className="text-sm text-mu">{p.summary}</p>
      <div className="flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="tag">{s}</span>)}</div>
      <details className="mt-1 border-t border-line pt-3 text-sm text-mu">
        <summary className="cursor-pointer font-bold text-tx">Case study</summary>
        <div className="mt-3 space-y-3">
          <p><b className="text-tx">Problem.</b> {p.problem}</p>
          <p><b className="text-tx">Solution.</b> {p.solution}</p>
          <div>
            <b className="text-tx">Key features</b>
            <ul className="list-disc pl-5">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
          {p.impact && <p><b className="text-tx">Verified impact.</b> {p.impact}</p>}
          {p.roadmap && (
            <div>
              <b className="text-tx">Development roadmap</b>
              <ul className="mt-1 space-y-1">
                {p.roadmap.map((r) => (
                  <li key={r.label} className="flex items-center justify-between gap-3 rounded border border-line px-3 py-1.5">
                    <span>{r.label}</span>
                    <span className={r.state === "done" ? "font-bold text-a" : ""}>{stateLabel[r.state]}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs">This application is still in development and has not been released as production-ready.</p>
            </div>
          )}
          {p.linkedin && (
            <p>
              <b className="text-tx">Screenshots and video.</b>{" "}
              <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="font-bold text-a underline">View the project post on LinkedIn</a>
            </p>
          )}
        </div>
      </details>
      {(p.github || p.demo) && (
        <div className="flex gap-4 text-sm font-bold">
          {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-a"><Github size={15} /> GitHub</a>}
          {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-a"><ExternalLink size={15} /> Live demo</a>}
        </div>
      )}
    </motion.article>
  );
}

export default function Projects() {
  const [cat, setCat] = useState<Category>("All");
  const list = projects.filter((p) => cat === "All" || p.category === cat);
  return (
    <Section id="projects" title="Projects" lead="Practical builds across analytics, BI and automation. Confidential employer data is never shown.">
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {categories.map((c) => (
          <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${cat === c ? "border-ac2 bg-ac2 text-white" : "border-line text-mu"}`}>
            {c}
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout">{list.map((p) => <Card key={p.title} p={p} />)}</AnimatePresence>
      </motion.div>
    </Section>
  );
}
