import { NextResponse } from "next/server";
import { CONTACT_EMAIL } from "@/lib/site";

type Payload = {
  name: string; email: string; phone?: string; contactPref?: string;
  goals?: string[]; message?: string; insurance?: string; clientType?: string;
  state?: string; times?: string[]; website?: string;
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  let body: Payload;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }

  if (body.website) return NextResponse.json({ ok: true }); // honeypot
  if (!body.name?.trim() || !/^\S+@\S+\.\S+$/.test(body.email ?? "")) {
    return NextResponse.json({ error: "Name and a valid email are required." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? CONTACT_EMAIL;
  if (!key) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const row = (k: string, v?: string | string[]) =>
    v && (Array.isArray(v) ? v.length : v.trim()) ? `<p><b>${k}:</b> ${esc(Array.isArray(v) ? v.join(", ") : v)}</p>` : "";
  const html = [
    row("Name", body.name), row("Email", body.email), row("Phone", body.phone), row("Preferred contact", body.contactPref),
    row("Interested in", body.goals), row("Insurance", body.insurance), row("New or returning", body.clientType),
    row("Best times", body.times), row("Message", body.message),
  ].join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "Website <onboarding@resend.dev>",
      to, reply_to: body.email,
      subject: `New inquiry from ${body.name}`, html,
    }),
  });
  if (!res.ok) {
    // Log Resend's reason (no form contents) so failures are diagnosable in Vercel logs.
    console.error("Resend send failed", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
