"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { albums, photos, type Album } from "@/lib/site";

type Filter = Album | "All";

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const shown = filter === "All" ? photos : photos.filter((p) => p.album === filter);
  const current = open === null ? null : shown[open];

  const step = useCallback(
    (by: number) =>
      setOpen((i) => (i === null ? i : (i + by + shown.length) % shown.length)),
    [shown.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open !== null && !dialog.open) dialog.showModal();
    if (open === null && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <>
      <div className="filters" role="group" aria-label="Show photos from">
        {(["All", ...albums] as Filter[]).map((name) => (
          <button
            key={name}
            type="button"
            className="filter"
            aria-pressed={filter === name}
            onClick={() => {
              const apply = () => {
                setFilter(name);
                setOpen(null);
              };
              const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              if (!still && "startViewTransition" in document) {
                document.startViewTransition(() => flushSync(apply));
              } else {
                apply();
              }
            }}
          >
            {name}
          </button>
        ))}
      </div>

      <ul className="grid">
        {shown.map((photo, i) => (
          <li
            key={photo.src.src}
            style={{ viewTransitionName: `photo-${photos.indexOf(photo)}` }}
          >
            <button
              type="button"
              className="tile"
              onClick={() => setOpen(i)}
              aria-label={`Open photo: ${photo.caption}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                placeholder="blur"
                sizes="(max-width: 640px) 50vw, (max-width: 1000px) 33vw, 300px"
              />
              <span className="tile-caption">{photo.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
      >
        {current && (
          <figure>
            <Image
              key={current.src.src}
              src={current.src}
              alt={current.alt}
              placeholder="blur"
              sizes="92vw"
            />
            <figcaption>
              <span>{current.caption}</span>
              <span className="count">
                {open! + 1} of {shown.length}
              </span>
            </figcaption>
            <div className="lightbox-controls">
              <button type="button" onClick={() => step(-1)}>
                Previous
              </button>
              <button type="button" onClick={() => step(1)}>
                Next
              </button>
              <button type="button" onClick={() => setOpen(null)} autoFocus>
                Close
              </button>
            </div>
          </figure>
        )}
      </dialog>
    </>
  );
}
