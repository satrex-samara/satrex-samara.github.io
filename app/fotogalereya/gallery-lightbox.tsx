"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export type Photo = { n: number; src: string; thumb: string; alt: string; w: number; h: number };

export type PhotoGroup = {
  title: string;
  text: string;
  href: string;
  linkLabel: string;
  ids: number[];
};

function photoFromHash(photos: Photo[]): Photo | undefined {
  const match = window.location.hash.match(/^#photo-(\d+)$/);
  if (!match) return undefined;
  return photos.find((p) => p.n === Number(match[1]));
}

export default function GalleryLightbox({
  photos,
  groups,
}: {
  photos: Photo[];
  groups: PhotoGroup[];
}) {
  const [current, setCurrent] = useState<Photo | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Открытие — из эффекта: <img> внутри dialog должен сначала отрендериться.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (current && dialog && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    }
  }, [current]);

  // Deep-link /fotogalereya/#photo-N (ссылки из RSS и мини-галерей услуг).
  useEffect(() => {
    const openFromHash = () => {
      const photo = photoFromHash(photos);
      if (photo) setCurrent(photo);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [photos]);

  const openPhoto = (photo: Photo) => {
    setCurrent(photo);
    window.history.pushState(null, "", `#photo-${photo.n}`);
  };

  const handleClose = () => {
    setCurrent(null);
    if (window.location.hash.startsWith("#photo-")) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }
  };

  return (
    <>
      {groups.map((g) => (
        <section key={g.title} className="mt-12">
          <h2 className="text-2xl font-bold text-white">{g.title}</h2>
          <p className="mt-2 max-w-3xl text-slate-400">
            {g.text}{" "}
            <Link
              href={g.href}
              className="font-semibold text-emerald-400 transition hover:text-emerald-300"
            >
              {g.linkLabel} →
            </Link>
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos
              .filter((p) => g.ids.includes(p.n))
              .map((p) => (
                <figure
                  key={p.n}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50"
                >
                  <button
                    type="button"
                    onClick={() => openPhoto(p)}
                    className="block w-full cursor-zoom-in overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-emerald-400"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.thumb}
                      srcSet={`${p.thumb} 800w, ${p.src} ${p.w}w`}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      alt={p.alt}
                      width={800}
                      height={Math.round((800 * p.h) / p.w)}
                      loading={p.n <= 3 ? "eager" : "lazy"}
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                  <figcaption className="px-3 py-2 text-xs leading-snug text-slate-400">
                    {p.alt}
                  </figcaption>
                </figure>
              ))}
          </div>
        </section>
      ))}

      <dialog
        ref={dialogRef}
        aria-label="Просмотр фотографии"
        className="photo-dialog"
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        onClose={handleClose}
      >
        {current && (
          <figure className="photo-dialog__content">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.src}
              srcSet={`${current.thumb} 800w, ${current.src} ${current.w}w`}
              sizes="(max-width: 1024px) 100vw, 1600px"
              alt={current.alt}
              width={current.w}
              height={current.h}
              className="photo-dialog__img"
            />
            <figcaption>{current.alt}</figcaption>
            <button
              ref={closeRef}
              type="button"
              className="photo-dialog__close"
              onClick={() => dialogRef.current?.close()}
              aria-label="Закрыть просмотр"
            >
              Закрыть &#10005;
            </button>
          </figure>
        )}
      </dialog>
    </>
  );
}
