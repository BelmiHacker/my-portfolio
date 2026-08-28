import { siteConfig } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 px-6 py-10 sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-sm text-foreground/60 sm:flex-row">
        <p>
          © {year} {siteConfig.name}. All rights reserved.
        </p>
        <a href="#home" className="transition-colors hover:text-accent">
          Back to top
        </a>
      </div>
    </footer>
  );
}
