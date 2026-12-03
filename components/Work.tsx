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
          <p className="font-mono text-sm text-accent">02 — Projects</p>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Software for real moments.
          </h2>
          <p className="max-w-2xl leading-relaxed text-foreground/65">
            From smarter daily routines to cleaner rides and memorable play, these projects show how I approach useful software on Apple platforms.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={100 + index * 75} className="h-full">
              <ProjectCard project={project} index={index + 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
