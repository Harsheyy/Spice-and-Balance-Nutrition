import Image from "next/image";
import Link from "next/link";
import { cities, insurers, services } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-turmeric/25 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
          <div className="reveal">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[.25em] text-paprika">Virtual dietitian · North Carolina</p>
            <h1 className="text-5xl leading-[1.05] md:text-7xl">
              Let&rsquo;s talk about <em className="text-paprika">food.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              Nutrition that honors your traditions and your tastes. Evidence-based, judgment-free, and built around the comfort foods you love.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/book" className="btn btn-primary">Schedule an appointment</Link>
              <Link href="/services" className="btn btn-ghost">Explore services</Link>
            </div>
            <p className="mt-6 text-sm text-muted">Accepting {insurers.join(", ")}.</p>
          </div>
          <div className="reveal relative" style={{ animationDelay: ".15s" }}>
            <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2.5rem] bg-cardamom" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem]">
              <Image src="/images/hero.jpg" alt="A colorful bowl of avocado, chickpeas, sweet potato, tomatoes and greens" fill priority sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[0.8fr_1.2fr]">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
            <div aria-hidden className="absolute inset-0 -translate-x-3 translate-y-3 rounded-[2rem] bg-turmeric/60" />
            <Image src="/images/ashka.jpg" alt="Ashka Shah, registered dietitian, smiling behind a plate of kale and corn salad" fill sizes="(min-width:768px) 380px, 90vw" className="rounded-[2rem] object-cover" />
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[.25em] text-paprika">Meet the dietitian</p>
            <h2 className="text-4xl md:text-5xl">Ashka Shah</h2>
            <p className="mt-2 text-muted">MPH, RD, LDN</p>
            <div className="mt-6 space-y-5 text-lg text-ink/80">
              <p>Hi, I&rsquo;m Ashka, a Registered Dietitian and founder of Spice and Balance Nutrition. I earned my Master&rsquo;s of Public Health in Nutrition and Dietetics at the University of North Carolina.</p>
              <p>Experienced with culturally diverse cuisines, I specialize in weaving your favorite comfort foods into a personalized, balanced nutrition plan that honors your traditions and tastes.</p>
              <p>As a lover of both science and flavor, I combine evidence-based practice with creative meal ideas. My approach is compassionate, judgment-free, and designed to meet you where you are.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[.25em] text-paprika">Our philosophy</p>
            <h2 className="text-4xl md:text-5xl">Health is not one-size-fits-all.</h2>
            <p className="mt-6 text-lg text-muted">
              Whether you want to manage a health condition, improve your energy, or simply enjoy a more balanced diet, we guide you every step of the way, focusing on balanced eating, mindful choices, and practical strategies that include the foods you enjoy.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src="/images/greens.jpg" alt="A vibrant salad bowl with carrots, radish, cucumber and avocado" fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
            </div>
            <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src="/images/spread.jpg" alt="A blue bowl of greens, egg, tomato and radish on a wooden table" fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.title} href="/services" className="group rounded-3xl border border-ink/10 bg-white/60 p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <span className="font-display text-sm text-turmeric">{s.glyph}</span>
              <h3 className="mt-2 text-xl group-hover:text-paprika">{s.title}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-cardamom text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-4xl md:text-5xl">Now accepting patients in North Carolina</h2>
            <p className="mt-4 text-cream/70">Fully virtual, so you can meet from anywhere in the state, including:</p>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {cities.map((c) => (
                <li key={c} className="rounded-full border border-cream/25 px-4 py-1.5 text-sm">{c}</li>
              ))}
            </ul>
            <Link href="/book" className="btn mt-10 bg-turmeric text-ink">Book your first visit</Link>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-full">
            <Image src="/images/bowl.jpg" alt="A tofu, edamame, corn and cabbage bowl" fill sizes="(min-width:768px) 30vw, 80vw" className="object-cover" />
          </div>
        </div>
      </section>
    </>
  );
}
