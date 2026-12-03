import Image from "next/image";
import Reveal from "@/components/Reveal";
import { ArrowUpRightIcon } from "@/components/icons";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-8"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-12">
        <Reveal className="flex flex-col gap-4">
          <p className="font-mono text-sm text-accent">03 — Achievements</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Building, presenting, and competing.
          </h2>
        </Reveal>

        <Reveal className="grid overflow-hidden rounded-3xl border border-white/10 bg-white/[.025] md:grid-cols-[.9fr_1.1fr]">
          <div className="relative aspect-[4/3] overflow-hidden bg-white/[.03] md:aspect-auto md:min-h-[26rem]">
            <Image
              src="/achievements/we-are-student-2026.jpg"
              alt="Belmiro presenting his team's research at WE ARE Student Conference 2026"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover object-[center_35%]"
            />
          </div>

          <div className="flex flex-col gap-5 p-6 sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              Accepted paper · 23 November 2026
            </p>
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                WE ARE Student Conference 2026
              </h3>
              <p className="text-sm font-medium text-foreground/60">
                First author and team presenter
              </p>
            </div>
            <p className="text-sm leading-relaxed text-foreground/70">
              Co-developed and presented a distance-aware method for detecting rare network attacks in imbalanced traffic data. In our experiments, it removed 62.8% fewer samples than standard Tomek Links while achieving comparable macro F1 across 50 training seeds.
            </p>
            <p className="border-l-2 border-accent/60 pl-4 text-sm leading-relaxed text-foreground/60">
              “Tomek Links Modification Method for Overlap Reduction in Imbalanced Network Traffic Data Using XGBoost and SHAP”
            </p>
            <a
              href="https://research.binus.ac.id/wearestudent/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1 text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
            >
              About the conference
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <Reveal className="grid overflow-hidden rounded-3xl border border-white/10 bg-white/[.025] md:grid-cols-[.9fr_1.1fr]">
          <div className="relative aspect-[4/3] overflow-hidden bg-white/[.03] md:aspect-auto md:min-h-[26rem]">
            <Image
              src="/achievements/code-6-2026.jpg"
              alt="Three BAIM team members at the CODE 6.0 competition"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover object-[center_35%]"
            />
          </div>

          <div className="flex flex-col gap-5 p-6 sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              Top 5 finalist · 9–10 August 2026
            </p>
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f1ebff]">
                <Image
                  src="/achievements/baim-logo.png"
                  alt="BAIM logo"
                  width={52}
                  height={38}
                  className="h-auto w-12"
                />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  CODE 6.0 · AMIKOM Yogyakarta
                </h3>
                <p className="text-sm font-medium text-foreground/60">
                  Lead Android and backend developer
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-foreground/70">
              Built BAIM with my team, an Android app prototype designed to help autistic children communicate their needs. It combines a visual communication board with personalized gesture recognition and speech output to help caregivers understand each child&apos;s gestures.
            </p>
            <p className="border-l-2 border-accent/60 pl-4 text-sm leading-relaxed text-foreground/60">
              Kotlin · Jetpack Compose · MediaPipe · Firebase
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
