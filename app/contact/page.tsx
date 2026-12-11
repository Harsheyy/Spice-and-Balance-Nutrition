import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { PHONE, PHONE_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact a Dietitian in NC",
  description: "Send a note to Spice and Balance Nutrition or call (704) 412-1930. Ready to schedule? Book online.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[.25em] text-paprika">Contact</p>
        <h1 className="text-5xl md:text-6xl">Let&rsquo;s get you started.</h1>
        <p className="mt-6 text-lg text-muted">Tell us a little about what you&rsquo;re looking for and we&rsquo;ll follow up. Ready to pick a time right now?</p>
        <div className="mt-8 space-y-3">
          <Link href="/book" className="btn btn-primary">Book online</Link>
          <p className="pt-2 text-sm text-muted">Or call <a href={PHONE_HREF} className="font-semibold text-ink underline underline-offset-4">{PHONE}</a></p>
        </div>
      </div>
      <ContactForm />
    </div>
  );
}
