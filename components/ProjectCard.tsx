import Image from "next/image";
import type { Project } from "@/data/projects";
import { ArrowUpRightIcon } from "@/components/icons";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 transition-colors hover:border-accent">
      <div className="relative aspect-video overflow-hidden bg-white/[.03]">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className={`transition-transform duration-300 group-hover:scale-[1.03] ${
            project.imageFit === "contain" ? "object-contain p-6" : "object-cover"
          }`}
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
        <p className="flex-1 text-sm leading-relaxed text-foreground/70">{project.description}</p>

        <ul className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent"
            >
              {tag}
            </li>
          ))}
        </ul>

        {project.links && project.links.length > 0 ? (
          <div className="mt-2 flex flex-wrap gap-4">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
              >
                {link.label}
                <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        ) : (
          <span className="mt-2 text-sm text-foreground/40">Source not publicly available</span>
        )}
      </div>
    </article>
  );
}
