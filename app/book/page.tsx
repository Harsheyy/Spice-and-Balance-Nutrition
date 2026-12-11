import type { Metadata } from "next";
import Link from "next/link";
import { BookingEmbed } from "@/components/BookingEmbed";
import { PHONE, PHONE_HREF, insurers } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Virtual Dietitian Visit",
  description: "Schedule a virtual nutrition visit with Ashka Shah, RD, LDN. $75 initial consultation, $35 follow-ups. Aetna, BCBS and UnitedHealthcare accepted.",
  alternates: { canonical: "/book" },
};

export default function Book() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-20">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[.25em] text-paprika">Book online</p>
      <h1 className="max-w-3xl text-5xl md:text-6xl">Pick a time that works for you.</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">
        Choose a visit type and see live availability below. All visits are virtual, and booking is handled securely by Healthie.
      </p>

      <ul className="mt-8 grid gap-3 text-sm sm:grid-cols-3">
        <li className="rounded-2xl bg-sand px-5 py-4"><b className="block font-display text-lg">Initial consultation</b>60 minutes · $75 self-pay</li>
        <li className="rounded-2xl bg-sand px-5 py-4"><b className="block font-display text-lg">Follow-up visit</b>30 minutes · $35 self-pay</li>
        <li className="rounded-2xl bg-sand px-5 py-4"><b className="block font-display text-lg">Insurance</b>{insurers.join(", ")}</li>
      </ul>

      <div className="mt-10">
        <BookingEmbed />
      </div>

      <p className="mt-10 text-center text-muted">
        Questions first? <Link href="/contact" className="font-semibold text-ink underline underline-offset-4">Send us a note</Link> or call{" "}
        <a href={PHONE_HREF} className="font-semibold text-ink underline underline-offset-4">{PHONE}</a>.
      </p>
    </div>
  );
}
