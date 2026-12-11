import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dietitian Services in NC",
  description: "Personalized nutrition, weight management, plant-based, South Asian and cultural diets, diabetes and PCOS nutrition, virtually across North Carolina.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[.25em] text-paprika">Services offered</p>
      <h1 className="max-w-3xl text-5xl md:text-6xl">Support for your unique health goals.</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">Personalized nutrition across North Carolina, grounded in science and tailored to your lifestyle.</p>
      <div className="relative mt-12 aspect-[21/9] overflow-hidden rounded-[2rem]">
        <Image src="/images/veg.jpg" alt="Bowls of fresh vegetables, beans and grains" fill priority sizes="(min-width:1152px) 1100px, 100vw" className="object-cover" />
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {services.map((s) => (
          <article key={s.title} className="rounded-3xl border border-ink/10 bg-white/60 p-8">
            <span className="font-display text-turmeric">{s.glyph}</span>
            <h2 className="mt-2 text-2xl">{s.title}</h2>
            <p className="mt-3 text-muted">{s.body}</p>
          </article>
        ))}
      </div>
      <div className="mt-14 rounded-3xl bg-sand p-10 text-center">
        <h2 className="text-3xl">Ready to get started?</h2>
        <Link href="/book" className="btn btn-primary mt-6">Schedule an appointment</Link>
      </div>
    </div>
  );
}
