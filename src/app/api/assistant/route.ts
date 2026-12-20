import { NextResponse } from "next/server";
import { z } from "zod";
import { about, certificates, datavero, experience, projects, site, skills } from "@/content/site";
import { clientIp, rateLimit } from "@/lib/security";

/**
 * Answers only from the verified content in src/content/site.ts.
 * No external API and no keys. If nothing matches, it says so.
 */
const rules: { keys: string[]; answer: () => string }[] = [
  {
    keys: ["email", "contact", "reach", "hire", "linkedin", "github"],
    answer: () => `You can email Riya at ${site.links.email}, message her on LinkedIn, or use the contact form on this page.`,
  },
  {
    keys: ["experience", "work", "job", "company", "intern", "parishram", "gypr", "ey "],
    answer: () => experience.map((e) => `${e.role} at ${e.org} (${e.period})`).join(". ") + ".",
  },
  {
    keys: ["skill", "tool", "tech", "python", "sql", "power bi", "excel", "mcp", "n8n", "zapier", "rag", "llm", "lovable"],
    answer: () => Object.entries(skills).map(([k, v]) => `${k}: ${v.join(", ")}`).join(". ") + ".",
  },
  {
    keys: ["project", "built", "bot", "ocr", "gymflow", "fraud", "pizza", "dashboard"],
    answer: () => "Projects: " + projects.map((p) => `${p.title} (${p.status})`).join("; ") + ". Open the Projects section for case studies.",
  },
  {
    keys: ["education", "degree", "bca", "mca", "college", "university", "study"],
    answer: () => about.education.join(". ") + ".",
  },
  {
    keys: ["datavero", "service", "freelance", "automation for", "small business"],
    answer: () => `${datavero.intro} Services: ${datavero.services.map((s) => s[0]).join(", ")}.`,
  },
  {
    keys: ["certificate", "certification", "forage", "simulation", "course"],
    answer: () => `Riya holds ${certificates.length} certificates, including job simulations from BCG, Skyscanner, Deloitte, Tata and Goldman Sachs on Forage, and Microsoft and LinkedIn courses in generative AI and data analysis.`,
  },
  {
    keys: ["achievement", "award", "poster", "gdsc", "google developer"],
    answer: () => about.achievements.join(". ") + ".",
  },
  {
    keys: ["where", "location", "city", "based"],
    answer: () => `Riya is based in ${site.location}.`,
  },
  {
    keys: ["goal", "career", "looking", "interest"],
    answer: () => about.focus,
  },
];

const schema = z.object({ q: z.string().min(2).max(200) });

export async function POST(req: Request) {
  if (!rateLimit(`assistant:${clientIp(req)}`, 30, 10 * 60 * 1000)) {
    return NextResponse.json({ answer: "Too many questions. Please try again in a few minutes." }, { status: 429 });
  }
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ answer: "Please type a short question." }, { status: 400 });
  const q = ` ${parsed.data.q.toLowerCase()} `;
  const hit = rules.find((r) => r.keys.some((k) => q.includes(k)));
  return NextResponse.json({
    answer: hit ? hit.answer() : "I don't have that information. Please use the contact form or email Riya directly.",
  });
}
