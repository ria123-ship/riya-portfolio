import { NextResponse } from "next/server";
import { z } from "zod";
import { clean, clientIp, rateLimit } from "@/lib/security";
import { enquiryTypes } from "@/content/site";

const schema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email().max(120),
  company: z.string().max(100).optional().default(""),
  type: z.enum(enquiryTypes),
  message: z.string().min(10).max(1500),
  website: z.string().max(200).optional().default(""), // honeypot
  elapsed: z.number().optional(), // ms the form was open
});

export async function POST(req: Request) {
  if (!rateLimit(`contact:${clientIp(req)}`, 5, 60 * 60 * 1000)) {
    return NextResponse.json({ ok: false, error: "Too many messages. Please try again later." }, { status: 429 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Please check the form fields and try again." }, { status: 400 });
  }
  const d = parsed.data;

  // Bots: filled honeypot or submitted in under 3 seconds. Pretend success.
  if (d.website || (d.elapsed !== undefined && d.elapsed < 3000)) {
    return NextResponse.json({ ok: true });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    return NextResponse.json({ ok: false, error: "Email delivery is not configured yet." }, { status: 503 });
  }

  const text = [
    `Name: ${clean(d.name)}`,
    `Email: ${clean(d.email)}`,
    `Company: ${clean(d.company) || "-"}`,
    `Type: ${d.type}`,
    "",
    clean(d.message),
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: clean(d.email),
      subject: `[Portfolio] ${d.type} from ${clean(d.name)}`,
      text,
    }),
  });
  if (!res.ok) {
    return NextResponse.json({ ok: false, error: "Could not send the message right now." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
