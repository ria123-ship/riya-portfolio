"use client";
import { useRef, useState } from "react";
import Section from "./Section";
import { enquiryTypes, site } from "@/content/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function Contact() {
  const opened = useRef(Date.now());
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const next: Errors = {};
    if (v("name").length < 2) next.name = "Enter your full name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("email"))) next.email = "Enter a valid email address.";
    if (v("message").length < 10) next.message = "Write at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: v("name"), email: v("email"), company: v("company"), type: v("type"), message: v("message"), website: v("website"), elapsed: Date.now() - opened.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setState("ok");
        form.reset();
      } else {
        setState("error");
        setMsg(data.error ?? "Something went wrong.");
      }
    } catch {
      setState("error");
      setMsg("Network error.");
    }
  }

  return (
    <Section id="contact" title="Contact" lead="For a job opportunity, a freelance project or an automation idea, send a message.">
      <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
        <form onSubmit={onSubmit} noValidate className="card">
          <label htmlFor="name" className="text-sm font-semibold">Full name</label>
          <input id="name" name="name" required maxLength={80} autoComplete="name" className="field" aria-invalid={!!errors.name} />
          {errors.name && <p className="mb-2 text-xs text-red-400">{errors.name}</p>}
          <label htmlFor="email" className="mt-2 block text-sm font-semibold">Email address</label>
          <input id="email" name="email" type="email" required maxLength={120} autoComplete="email" className="field" aria-invalid={!!errors.email} />
          {errors.email && <p className="mb-2 text-xs text-red-400">{errors.email}</p>}
          <label htmlFor="company" className="mt-2 block text-sm font-semibold">Company name</label>
          <input id="company" name="company" maxLength={100} autoComplete="organization" className="field" />
          <label htmlFor="type" className="mt-2 block text-sm font-semibold">Enquiry type</label>
          <select id="type" name="type" className="field">{enquiryTypes.map((t) => <option key={t}>{t}</option>)}</select>
          <label htmlFor="message" className="mt-2 block text-sm font-semibold">Message</label>
          <textarea id="message" name="message" rows={5} maxLength={1500} required className="field" aria-invalid={!!errors.message} />
          {errors.message && <p className="mb-2 text-xs text-red-400">{errors.message}</p>}
          {/* Honeypot: hidden from people, bots tend to fill it */}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
          <button type="submit" disabled={state === "sending"} className="btn btn-p mt-3 disabled:opacity-60">{state === "sending" ? "Sending..." : "Send message"}</button>
          <div role="status" className="mt-3 text-sm">
            {state === "ok" && <p className="font-semibold text-a">Message sent. I will reply by email.</p>}
            {state === "error" && (
              <p className="text-red-400">{msg} You can also email me at <a className="underline" href={`mailto:${site.links.email}`}>{site.links.email}</a>.</p>
            )}
          </div>
        </form>
        <div className="card space-y-2 text-sm">
          <h3 className="font-bold">Links</h3>
          <p className="text-mu">Location: {site.location}</p>
          <p><a className="text-a underline" href={`mailto:${site.links.email}`}>{site.links.email}</a></p>
          {site.links.linkedin && <p><a className="text-a underline" href={site.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></p>}
          {site.links.github && <p><a className="text-a underline" href={site.links.github} target="_blank" rel="noopener noreferrer">GitHub</a></p>}
          {site.links.resume && <p><a className="text-a underline" href={site.links.resume} download>Resume (PDF)</a></p>}
        </div>
      </div>
    </Section>
  );
}
