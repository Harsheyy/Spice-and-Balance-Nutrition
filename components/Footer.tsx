import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, PHONE, PHONE_HREF } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <div className="inline-block rounded-2xl bg-cream px-4 py-2">
            <Image src="/logo.png" alt="Spice & Balance Nutrition" width={400} height={196} className="h-16 w-auto" />
          </div>
          <p className="mt-3 max-w-xs text-sm text-cream/70">Virtual dietitian services across North Carolina. Spice up your plate, balance your life.</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold uppercase tracking-widest text-turmeric">Explore</p>
          <ul className="space-y-2 text-cream/80">
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/pricing">Pricing &amp; insurance</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/privacy">Privacy policy</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold uppercase tracking-widest text-turmeric">Say hello</p>
          <a href={PHONE_HREF} className="block text-cream/80 hover:text-white">{PHONE}</a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-2 block break-all text-cream/80 hover:text-white">{CONTACT_EMAIL}</a>
        </div>
      </div>
      <p className="border-t border-cream/10 py-5 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} Spice and Balance Nutrition, L.L.C. All rights reserved.
      </p>
    </footer>
  );
}
