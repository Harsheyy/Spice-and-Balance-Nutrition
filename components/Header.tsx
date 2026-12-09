import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2">
        <Link href="/" aria-label="Spice and Balance Nutrition, home">
          <Image src="/logo.png" alt="Spice & Balance Nutrition, Ashka Shah, MPH, RD, LDN" width={400} height={196} priority className="h-14 w-auto md:h-16" />
        </Link>
        <nav aria-label="Main" className="hidden gap-8 text-sm font-medium md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-paprika">{l.label}</Link>
          ))}
        </nav>
        <Link href="/book" className="btn btn-primary !py-2.5 !px-5 text-sm">Book a visit</Link>
      </div>
      <nav aria-label="Mobile" className="flex justify-center gap-6 border-t border-ink/5 py-2 text-sm font-medium md:hidden">
        {links.map((l) => (
          <Link key={l.href} href={l.href}>{l.label}</Link>
        ))}
      </nav>
    </header>
  );
}
