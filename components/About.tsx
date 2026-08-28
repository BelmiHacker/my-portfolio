import { siteConfig, skills } from "@/data/site";
import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-8"
    >
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[1.2fr_1fr]">
        <Reveal className="flex flex-col gap-4">
          <p className="font-mono text-sm text-accent">01 — About</p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            A little about me
          </h2>
          <p className="max-w-lg leading-relaxed text-foreground/70">
            I&apos;m an undergraduate Computer Science student at {siteConfig.university},
            currently also part of the {siteConfig.currentProgram} program. I have a strong
            passion for exploring how technology can bring ideas to life, enjoy solving problems
            through code, and continuously seek out new languages and tools to learn. I also love
            working within a team, where collaboration and shared ideas bring out the best in
            everyone, whether that&apos;s building interfaces, integrating AI, or experimenting
            with something new.
          </p>
        </Reveal>

        <Reveal delay={150} className="flex flex-col gap-4">
          <p className="font-mono text-sm text-accent">Skills &amp; tools</p>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-accent/40 px-3 py-1 text-sm text-foreground/80 transition-colors hover:border-accent hover:text-accent"
              >
                {skill}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
