import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Spice and Balance Nutrition collects, uses and protects the information you share through this website.",
  alternates: { canonical: "/privacy" },
};

const h2 = "mt-12 text-2xl md:text-3xl";

export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-20">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[.25em] text-paprika">Privacy</p>
      <h1 className="text-5xl md:text-6xl">Privacy Policy</h1>
      <p className="mt-4 text-sm text-muted">Last updated: December 9, 2026</p>

      <div className="mt-8 space-y-4 text-lg text-ink/80">
        <p>Spice and Balance Nutrition, L.L.C. (&ldquo;we,&rdquo; &ldquo;us&rdquo;) respects your privacy. This page explains what information this website collects and how it is used.</p>

        <h2 className={h2}>What we collect</h2>
        <p>When you send a message through our contact form, you choose what to share. The form asks for:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>Your name, email address, and (optionally) phone number</li>
          <li>How you prefer to be contacted and when you are generally free</li>
          <li>The nutrition topics you are interested in and any note you choose to write</li>
          <li>Whether you are a new or returning client and your insurance plan</li>
        </ul>
        <p>Please do not include detailed medical information in the contact form. Health history is discussed during your visit.</p>

        <h2 className={h2}>How we use it</h2>
        <p>We use this information only to respond to your inquiry and help you schedule care. We do not sell your information, and we do not use it for advertising.</p>

        <h2 className={h2}>Who processes it</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>Email delivery:</strong> Contact form messages are delivered to us by Resend, an email service provider.</li>
          <li><strong>Website hosting:</strong> This site is hosted by Vercel, which may keep standard server logs such as IP address and browser type.</li>
          <li><strong>Scheduling and payments:</strong> Online booking is handled by Healthie. Information you enter there, including payment card details and appointment information, is collected and governed by Healthie&rsquo;s own privacy policy and terms, not this page.</li>
        </ul>

        <h2 className={h2}>Cookies</h2>
        <p>This website does not use advertising or tracking cookies. The embedded Healthie booking calendar may set its own cookies; see Healthie&rsquo;s privacy policy.</p>

        <h2 className={h2}>How long we keep it</h2>
        <p>We keep contact form messages only as long as needed to respond to you and manage scheduling, unless you become a client, in which case your information is handled as part of your care record.</p>

        <h2 className={h2}>Your choices</h2>
        <p>You can ask us to correct or delete information you sent through this website by emailing us at the address below.</p>

        <h2 className={h2}>Contact</h2>
        <p>Questions about this policy? Email <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-ink underline underline-offset-4">{CONTACT_EMAIL}</a>.</p>

        <p className="pt-6 text-sm text-muted">We may update this policy from time to time. The date at the top shows when it was last revised.</p>
      </div>
    </div>
  );
}
