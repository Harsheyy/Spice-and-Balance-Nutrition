"use client";

import Link from "next/link";
import { useState } from "react";
import { PHONE, PHONE_HREF, insurers, services } from "@/lib/site";

type Data = {
  name: string; email: string; phone: string; contactPref: string;
  goals: string[]; message: string;
  insurance: string; clientType: string; times: string[]; website: string;
};

const init: Data = { name: "", email: "", phone: "", contactPref: "Email", goals: [], message: "", insurance: "", clientType: "", times: [], website: "" };
const steps = ["About you", "Your goals", "Logistics", "Review"];
const timeSlots = ["Weekday mornings", "Weekday afternoons", "Weekday evenings", "Weekends"];
const insuranceOptions = [...insurers, "Other insurance", "Paying out-of-pocket"];

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm font-medium transition ${active ? "border-cardamom bg-cardamom text-cream" : "border-ink/20 bg-white/60 hover:border-cardamom"}`}>
      {active ? "✓ " : ""}{children}
    </button>
  );
}

const field = "mt-2 w-full rounded-2xl border border-ink/20 bg-white px-4 py-3 outline-none focus:border-cardamom focus:ring-2 focus:ring-turmeric/50";

export function ContactForm() {
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Data>(init);
  const [err, setErr] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "unavailable">("idle");

  const set = <K extends keyof Data>(k: K, v: Data[K]) => setD((p) => ({ ...p, [k]: v }));
  const toggle = (k: "goals" | "times", v: string) =>
    set(k, d[k].includes(v) ? d[k].filter((x) => x !== v) : [...d[k], v]);

  function next() {
    if (step === 0) {
      if (!d.name.trim()) return setErr("Please tell us your name.");
      if (!/^\S+@\S+\.\S+$/.test(d.email)) return setErr("Please enter a valid email address.");
    }
    setErr(""); setStep((s) => s + 1);
  }

  async function submit() {
    setStatus("sending"); setErr("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      if (res.ok) return setStatus("done");
      const j = await res.json().catch(() => ({}));
      if (j.error === "not_configured" || res.status >= 500) return setStatus("unavailable");
      setErr(j.error ?? "Something went wrong."); setStatus("idle");
    } catch { setStatus("unavailable"); }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-3xl bg-cardamom p-10 text-center text-cream">
        <p className="font-display text-4xl">Thank you, {d.name.split(" ")[0]}!</p>
        <p className="mt-3 text-cream/80">Your note is on its way. We&rsquo;ll be in touch soon. Want to skip ahead?</p>
        <Link href="/book" className="btn mt-6 bg-turmeric text-ink">Book online now</Link>
      </div>
    );
  }
  if (status === "unavailable") {
    return (
      <div role="alert" className="rounded-3xl border border-paprika/40 bg-white p-10 text-center">
        <p className="font-display text-3xl">We couldn&rsquo;t send that just now.</p>
        <p className="mt-3 text-muted">Sorry about that. Please reach us directly and we&rsquo;ll get you sorted.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={PHONE_HREF} className="btn btn-ghost">Call {PHONE}</a>
          <Link href="/book" className="btn btn-primary">Book online</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-ink/10 bg-white/70 p-6 shadow-sm md:p-10">
      <ol className="mb-8 flex gap-2" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s} className="flex-1" aria-current={i === step ? "step" : undefined}>
            <div className={`h-1.5 rounded-full ${i <= step ? "bg-paprika" : "bg-ink/10"}`} />
            <span className={`mt-2 block text-xs font-semibold uppercase tracking-wider ${i === step ? "text-ink" : "text-muted/70"}`}>{s}</span>
          </li>
        ))}
      </ol>

      <form onSubmit={(e) => { e.preventDefault(); step < 3 ? next() : submit(); }} noValidate>
        <div aria-hidden className="absolute -left-[9999px]">
          <label>Website<input tabIndex={-1} autoComplete="off" value={d.website} onChange={(e) => set("website", e.target.value)} /></label>
        </div>

        {step === 0 && (
          <div className="space-y-5">
            <h2 className="text-3xl">First, who are we talking to?</h2>
            <label className="block text-sm font-semibold">Name *<input className={field} value={d.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" /></label>
            <label className="block text-sm font-semibold">Email *<input type="email" className={field} value={d.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" /></label>
            <label className="block text-sm font-semibold">Phone <span className="font-normal text-muted">(optional)</span><input type="tel" className={field} value={d.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" /></label>
            <fieldset>
              <legend className="text-sm font-semibold">Best way to reach you</legend>
              <div className="mt-2 flex gap-2">
                {["Email", "Phone call", "Text"].map((o) => <Chip key={o} active={d.contactPref === o} onClick={() => set("contactPref", o)}>{o}</Chip>)}
              </div>
            </fieldset>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-3xl">What would you like help with?</h2>
            <p className="text-muted">Choose all that apply.</p>
            <div className="flex flex-wrap gap-2">
              {services.map((s) => <Chip key={s.title} active={d.goals.includes(s.title)} onClick={() => toggle("goals", s.title)}>{s.title}</Chip>)}
              <Chip active={d.goals.includes("Something else")} onClick={() => toggle("goals", "Something else")}>Something else</Chip>
            </div>
            <label className="block text-sm font-semibold">Anything else we should know?
              <textarea rows={4} className={field} value={d.message} onChange={(e) => set("message", e.target.value)} placeholder="Favorite foods, cultural preferences, questions…" />
            </label>
            <p className="text-xs text-muted">Please don&rsquo;t include detailed medical information here. We&rsquo;ll cover that in your visit. See our <Link href="/privacy" className="underline underline-offset-2">privacy policy</Link>.</p>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-3xl">A few logistics.</h2>
            <fieldset>
              <legend className="text-sm font-semibold">Have you seen us before?</legend>
              <div className="mt-2 flex gap-2">
                {["I'm new", "I'm a returning client"].map((o) => <Chip key={o} active={d.clientType === o} onClick={() => set("clientType", o)}>{o}</Chip>)}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-sm font-semibold">Insurance</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {insuranceOptions.map((o) => <Chip key={o} active={d.insurance === o} onClick={() => set("insurance", o)}>{o}</Chip>)}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-sm font-semibold">When are you usually free?</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {timeSlots.map((o) => <Chip key={o} active={d.times.includes(o)} onClick={() => toggle("times", o)}>{o}</Chip>)}
              </div>
            </fieldset>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className="text-3xl">Looks good?</h2>
            <dl className="divide-y divide-ink/10 rounded-2xl bg-sand p-5 text-sm">
              {([
                ["Name", d.name], ["Email", d.email], ["Phone", d.phone], ["Reach me by", d.contactPref],
                ["Help with", d.goals.join(", ")], ["Notes", d.message], ["Client", d.clientType],
                ["Insurance", d.insurance], ["Free", d.times.join(", ")],
              ] as const).filter(([, v]) => v).map(([k, v]) => (
                <div key={k} className="flex gap-4 py-2"><dt className="w-28 shrink-0 font-semibold">{k}</dt><dd className="whitespace-pre-wrap">{v}</dd></div>
              ))}
            </dl>
          </div>
        )}

        {err && <p role="alert" className="mt-4 text-sm font-semibold text-paprika">{err}</p>}

        <div className="mt-8 flex items-center justify-between">
          {step > 0 ? <button type="button" onClick={() => { setErr(""); setStep(step - 1); }} className="text-sm font-semibold underline underline-offset-4">← Back</button> : <span />}
          <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-60">
            {step < 3 ? "Continue →" : status === "sending" ? "Sending…" : "Send my note"}
          </button>
        </div>
      </form>
    </div>
  );
}
