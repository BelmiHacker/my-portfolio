"use client";

import { useState } from "react";
import { navLinks, siteConfig } from "@/data/site";
import { CloseIcon, MenuIcon } from "@/components/icons";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 sm:px-8">
        <a href="#home" aria-label={`${siteConfig.name}, back to top`} className="font-mono text-sm font-semibold tracking-tight text-accent">
          {siteConfig.name}
        </a>

        <nav className="hidden items-center gap-4 text-sm sm:flex lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-foreground/70 transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteConfig.cv}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View CV (PDF, opens in a new tab)"
            className="rounded-md border border-accent/50 px-3 py-1.5 text-accent transition-colors hover:bg-accent/10"
          >
            CV
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-white/10 sm:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {isOpen && (
        <nav className="flex flex-col gap-1 border-t border-white/10 px-6 pb-4 sm:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="rounded-md px-2 py-2 text-sm text-foreground/70 hover:bg-white/5 hover:text-accent"
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteConfig.cv}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            aria-label="View CV (PDF, opens in a new tab)"
            className="rounded-md px-2 py-2 text-sm text-accent hover:bg-white/5"
          >
            CV
          </a>
        </nav>
      )}
    </header>
  );
}
