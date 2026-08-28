"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { CloseIcon } from "@/components/icons";

export default function Lightbox({
  src,
  alt,
  width,
  height,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`View larger image: ${alt}`}
        className={`relative overflow-hidden rounded-lg border border-white/10 transition-opacity hover:opacity-80 ${className ?? ""}`}
      >
        <Image src={src} alt={alt} fill sizes="192px" className="object-cover" />
      </button>

      {mounted &&
        isOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-6 backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close"
              className="absolute right-6 top-6 rounded-full p-2 text-foreground/70 transition-colors hover:bg-white/10 hover:text-foreground"
            >
              <CloseIcon className="h-6 w-6" />
            </button>

            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              onClick={(event) => event.stopPropagation()}
              className="h-auto max-h-[85vh] w-auto max-w-[90vw] rounded-lg object-contain"
            />
          </div>,
          document.body,
        )}
    </>
  );
}
