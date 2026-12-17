"use client";

import Image from "next/image";
import { Play, X } from "@phosphor-icons/react";
import { useRef, useState } from "react";

type MakeoverVideoProps = {
  src: string;
  poster: string;
  title: string;
  label: string;
};

export function MakeoverVideo({ src, poster, title, label }: MakeoverVideoProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function showVideo() {
    dialog.current?.showModal();
    setOpen(true);
  }

  return (
    <>
      <button type="button" onClick={showVideo} aria-haspopup="dialog" className="focus-ring flex w-full items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-2 text-left hover:border-[var(--accent)]">
        <span className="relative grid aspect-video w-24 shrink-0 place-items-center overflow-hidden rounded-lg bg-[var(--surface-2)]">
          <Image src={poster} alt="" fill className="object-cover" sizes="96px" />
          <span className="relative grid size-8 place-items-center rounded-full bg-black/65 text-white">
            <Play size={14} weight="fill" />
          </span>
        </span>
        <span className="min-w-0 pr-2">
          <span className="block text-sm font-semibold text-[var(--ink)]">{label}</span>
          <span className="mt-1 block text-xs text-[var(--muted)]">{title}</span>
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        onClose={() => setOpen(false)}
        className="m-auto w-[calc(100%-2rem)] max-w-3xl overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-0 text-[var(--ink)] shadow-xl backdrop:bg-black/70"
      >
        <div className="flex items-center justify-between gap-4 px-4 py-2">
          <p className="text-sm font-semibold">{title}</p>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close video" className="focus-ring grid size-11 shrink-0 place-items-center rounded-lg hover:bg-[var(--surface-2)]">
            <X size={20} weight="bold" />
          </button>
        </div>
        {open ? <video src={src} poster={poster} controls autoPlay muted playsInline aria-label={title} className="mx-auto block max-h-[70vh] w-full bg-black object-contain" /> : null}
      </dialog>
    </>
  );
}
