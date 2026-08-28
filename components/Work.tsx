import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";

export default function Work() {
  return (
    <section
      id="work"
      className="scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-8"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-12">
        <Reveal className="flex flex-col gap-4">
          <p className="font-mono text-sm text-accent">02 — Selected Work</p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            A few things I&apos;ve built
          </h2>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={100 + index * 100} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
