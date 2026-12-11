import type { Metadata } from "next";
import Link from "next/link";
import { insurers } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dietitian Pricing & Insurance",
  description: "Transparent pricing: $75 initial consultation, $35 follow-ups. Aetna, Blue Cross Blue Shield and UnitedHealthcare accepted.",
  alternates: { canonical: "/pricing" },
};

const tiers = [
  { name: "Initial consultation", length: "60 minutes", price: "$75", body: "A deep dive into your nutrition needs, health history, and goals, so we can build a personalized plan that suits your lifestyle.", featured: true },
  { name: "Follow-up visit", length: "30 minutes", price: "$35", body: "Check in on progress, adjust your plan, and get added support along the way. Available after your initial consultation.", featured: false },
];

export default function Pricing() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-20">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[.25em] text-paprika">Pricing</p>
      <h1 className="text-5xl md:text-6xl">Flexible, transparent pricing.</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">Both visit types can be paid either way: use your insurance or pay the self-pay rate. Either way, you pick what works for you.</p>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {tiers.map((t) => (
          <div key={t.name} className={`flex flex-col rounded-3xl p-8 ${t.featured ? "bg-cardamom text-cream" : "border border-ink/10 bg-white/60"}`}>
            <p className="text-sm uppercase tracking-widest opacity-70">{t.length}</p>
            <h2 className="mt-1 text-2xl">{t.name}</h2>
            <p className="font-display mt-5 text-6xl">{t.price}<span className="ml-2 text-base opacity-60">self-pay rate</span></p>
            <p className="mt-4 inline-flex items-center gap-2 self-start rounded-full bg-turmeric/25 px-3 py-1 text-sm font-semibold">
              ✓ Also covered by insurance
            </p>
            <p className="mt-5 flex-1 opacity-80">{t.body}</p>
            <Link href="/book" className={`btn mt-8 justify-center ${t.featured ? "bg-turmeric text-ink" : "btn-primary"}`}>Schedule now</Link>
          </div>
        ))}
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl bg-sand p-8">
          <h2 className="text-2xl">Insurance</h2>
          <p className="mt-3 text-muted">Both the initial consultation and follow-ups are covered by {insurers.join(", ")}. Your out-of-pocket cost with insurance depends on your plan, so check your copay or deductible with your insurer. More plans are on the way.</p>
        </section>
        <section className="rounded-3xl bg-sand p-8">
          <h2 className="text-2xl">Payment</h2>
          <p className="mt-3 text-muted">Credit card information is required before scheduling. Your card is charged after the visit.</p>
        </section>
      </div>
    </div>
  );
}
