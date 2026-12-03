import { experience } from "@/data/experience";
import Lightbox from "@/components/Lightbox";
import Reveal from "@/components/Reveal";

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-8"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-12">
        <Reveal>
          <p className="font-mono text-sm text-accent">04 — Experience</p>
        </Reveal>

        <ol className="flex flex-col">
          {experience.map((item, index) => (
            <li key={item.role + item.company}>
              <Reveal
                delay={100 + index * 100}
                className="grid grid-cols-1 gap-2 border-t border-white/10 py-8 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_1fr] sm:gap-8"
              >
                <p className="font-mono text-sm text-foreground/50">{item.period}</p>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {item.role} · <span className="text-foreground/60">{item.company}</span>
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-foreground/70">
                    {item.description}
                  </p>

                  {item.images && item.images.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-3">
                      {item.images.map((image) => (
                        <Lightbox
                          key={image.src}
                          src={image.src}
                          alt={image.alt}
                          width={image.width}
                          height={image.height}
                          className={image.portrait ? "h-44 w-28 sm:h-52 sm:w-36" : "h-28 w-40 sm:h-32 sm:w-48"}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
