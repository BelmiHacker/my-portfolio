import Image from "next/image";
import { siteConfig } from "@/data/site";
import Reveal from "@/components/Reveal";

export default function Hero() {
  return (
    <section id="home" className="relative isolate scroll-mt-24 overflow-hidden px-6 pt-16 sm:px-8 sm:pt-24">
      <div className="pointer-events-none absolute right-[-12rem] top-12 -z-10 h-[32rem] w-[32rem] rounded-full bg-accent/[.08] blur-3xl" />
      <Reveal className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col items-start gap-7 pb-12 md:pb-24">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent sm:text-sm">
            Software engineer · Product builder
          </p>

          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl md:text-6xl">
            I build software that makes <span className="text-accent">everyday decisions easier.</span>
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-foreground/70">
            {siteConfig.tagline}
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="#work" className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
              View my projects
            </a>
            <a href="#contact" className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
              Get in touch
            </a>
          </div>
        </div>

        <Reveal
          delay={200}
          className="relative order-first flex justify-center md:order-none md:justify-end md:self-end"
        >
          <div className="pointer-events-none absolute bottom-0 h-4/5 w-4/5 rounded-t-full bg-gradient-to-t from-accent/20 to-accent/5 blur-2xl" />
          <Image
            src={siteConfig.avatar}
            alt={`Photo of ${siteConfig.name}`}
            width={1564}
            height={1600}
            priority
            className="relative h-auto w-56 sm:w-72 md:w-[25rem] lg:w-[29rem]"
          />
        </Reveal>
      </Reveal>
    </section>
  );
}
