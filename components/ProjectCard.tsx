import Image from "next/image";
import type { Project } from "@/data/projects";
import { ArrowUpRightIcon } from "@/components/icons";

export default function ProjectCard({ project, featured = false, index }: { project: Project; featured?: boolean; index: number }) {
  return (
    <article className={`group flex h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[.025] transition-colors hover:border-accent/60 ${featured ? "flex-col sm:flex-row" : "flex-col"}`}>
      <div className={`relative overflow-hidden ${featured ? "aspect-video bg-[#17140a] sm:aspect-auto sm:min-h-[22rem] sm:w-1/2" : "aspect-video bg-white/[.03]"}`}>
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className={`transition-transform duration-500 group-hover:scale-[1.03] ${
            project.imageFit === "contain"
              ? "object-contain"
              : "object-cover"
          }`}
        />
      </div>

      <div className={`flex flex-1 flex-col p-6 ${featured ? "justify-center gap-5 sm:p-10" : "gap-4"}`}>
        <div className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.16em] text-accent">
          <span>{project.category}</span>
          <span className="text-foreground/40">{String(index).padStart(2, "0")}</span>
        </div>
        <h3 className={`font-semibold tracking-tight ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>{project.title}</h3>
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

        {project.links && project.links.length > 0 && (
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
        )}
      </div>
    </article>
  );
}
