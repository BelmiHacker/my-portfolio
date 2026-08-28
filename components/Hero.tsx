import Image from "next/image";
import { siteConfig } from "@/data/site";
import Reveal from "@/components/Reveal";

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-24 px-6 pt-24 sm:px-8">
      <Reveal className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col gap-8 pb-24">
          <p className="font-mono text-sm text-foreground/60">Hi, I&apos;m {siteConfig.name} 👋</p>

          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl sm:leading-tight md:text-6xl md:leading-tight">
            I turn ideas into <span className="text-accent">real, meaningful</span> experiences.
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-foreground/70">
            {siteConfig.tagline}
          </p>
        </div>

        <Reveal
          delay={200}
          className="order-first flex justify-center md:order-none md:justify-end md:self-end"
        >
          <Image
            src={siteConfig.avatar}
            alt={`Photo of ${siteConfig.name}`}
            width={1564}
            height={1600}
            priority
            className="h-auto w-64 sm:w-80 md:w-[26rem] lg:w-[30rem]"
          />
        </Reveal>
      </Reveal>
    </section>
  );
}
