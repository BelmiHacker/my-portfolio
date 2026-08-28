import { siteConfig } from "@/data/site";
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from "@/components/icons";
import Reveal from "@/components/Reveal";

const contactLinks = [
  { label: siteConfig.email, href: `mailto:${siteConfig.email}`, icon: MailIcon },
  {
    label: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`,
    icon: PhoneIcon,
  },
  { label: "GitHub", href: siteConfig.github, icon: GithubIcon },
  { label: "LinkedIn", href: siteConfig.linkedin, icon: LinkedinIcon },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-8"
    >
      <Reveal className="mx-auto flex max-w-5xl flex-col gap-8">
        <p className="font-mono text-sm text-accent">04 — Contact</p>
        <h2 className="max-w-lg text-2xl font-semibold tracking-tight sm:text-3xl">
          Let&apos;s work <span className="text-accent">together</span>
        </h2>
        <p className="max-w-md leading-relaxed text-foreground/70">
          I&apos;m currently open to new opportunities. Reach out and I&apos;ll get back to you as
          soon as I can.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {contactLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2 rounded-full border border-accent/60 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-ink"
            >
              <Icon className="h-4 w-4" />
              {label}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
