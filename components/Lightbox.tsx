"use client";

import { useRef } from "react";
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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thumbnailRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={thumbnailRef}
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`View larger image: ${alt}`}
        className={`relative overflow-hidden rounded-lg border border-white/10 transition-opacity hover:opacity-80 ${className ?? ""}`}
      >
        <Image src={src} alt={alt} fill sizes="192px" className="object-cover" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={`Larger image: ${alt}`}
        onClose={() => thumbnailRef.current?.focus()}
        className="fixed inset-0 h-dvh w-dvw max-h-none max-w-none bg-black/70 p-6 text-foreground backdrop:bg-black/70 backdrop:backdrop-blur-xl"
      >
        <div
          onClick={(event) => {
            if (event.target === event.currentTarget) dialogRef.current?.close();
          }}
          className="flex h-full items-center justify-center"
        >
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close"
            className="absolute right-6 top-6 rounded-full p-2 text-foreground transition-colors hover:bg-white/10"
          >
            <CloseIcon className="h-6 w-6" />
          </button>

          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="h-auto max-h-[85vh] w-auto max-w-[90vw] rounded-lg object-contain"
          />
        </div>
      </dialog>
    </>
  );
}
