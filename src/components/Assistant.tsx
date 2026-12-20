"use client";
import { MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Msg = { from: "bot" | "user"; text: string };

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Hi. Ask me about Riya’s experience, skills, projects, education or services." }]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => end.current?.scrollIntoView({ block: "nearest" }), [msgs]);

  async function ask(e: React.FormEvent) {
    e.preventDefault();
    const text = q.trim();
    if (text.length < 2 || busy) return;
    setMsgs((m) => [...m, { from: "user", text }]);
    setQ("");
    setBusy(true);
    try {
      const res = await fetch("/api/assistant", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q: text }) });
      const data = await res.json();
      setMsgs((m) => [...m, { from: "bot", text: data.answer }]);
    } catch {
      setMsgs((m) => [...m, { from: "bot", text: "Something went wrong. Please try again." }]);
    }
    setBusy(false);
  }

  return (
    <>
      {open && (
        <div role="dialog" aria-label="Ask Riya's Portfolio" className="fixed bottom-20 right-4 z-50 w-[min(360px,calc(100vw-2rem))] rounded-2xl border border-line bg-bg2 p-3 shadow-2xl">
          <div className="max-h-72 space-y-2 overflow-auto pb-2 text-sm" aria-live="polite">
            {msgs.map((m, i) => (
              <p key={i} className={`rounded-xl border px-3 py-2 ${m.from === "user" ? "ml-8 border-ac2 bg-ac2 text-white" : "border-line bg-bg"}`}>{m.text}</p>
            ))}
            <div ref={end} />
          </div>
          <form onSubmit={ask} className="mt-2 flex gap-2">
            <input value={q} onChange={(e) => setQ(e.target.value)} maxLength={200} placeholder="Ask about skills, projects, education" aria-label="Your question" className="field mb-0 flex-1" />
            <button className="btn btn-p" disabled={busy}>Ask</button>
          </form>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="btn btn-p fixed bottom-4 right-4 z-50 shadow-xl">
        {open ? <X size={16} /> : <MessageCircle size={16} />} Ask Riya’s Portfolio
      </button>
    </>
  );
}
