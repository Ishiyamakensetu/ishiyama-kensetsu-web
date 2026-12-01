"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Item = { src: string; alt: string; caption?: string; portrait?: boolean };

// 見学会の写真ギャラリー。縦写真は縦のまま見せ、拡大はキーボードでも操作できる
export default function EventGallery({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastOpened = useRef<number | null>(null);

  useEffect(() => {
    if (open === null) {
      // 閉じたら、開いた写真のボタンへフォーカスを戻す
      if (lastOpened.current !== null) triggers.current[lastOpened.current]?.focus();
      return;
    }
    lastOpened.current = open;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (items.length === 0) return null;

  return (
    <>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
        {items.map((item, i) => (
          <li key={item.src}>
            <figure>
              <button
                type="button"
                ref={(el) => {
                  triggers.current[i] = el;
                }}
                onClick={() => setOpen(i)}
                aria-label={`${item.alt}（拡大して見る）`}
                className={`group relative block w-full overflow-hidden bg-paper-tag cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  item.portrait ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  quality={75}
                  className="object-cover transition-transform duration-[450ms] [@media(hover:hover)]:group-hover:scale-[1.03]"
                />
              </button>
              {item.caption && (
                <figcaption className="mt-3 text-sm text-ink-secondary leading-relaxed">{item.caption}</figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={items[open].alt}
          className="fixed inset-0 z-[100] bg-sumi/95 flex items-center justify-center p-4"
          onClick={() => setOpen(null)}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(null)}
            className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center text-on-sumi text-2xl border border-on-sumi/40"
            aria-label="閉じる"
          >
            ×
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={items[open].src}
            alt={items[open].alt}
            className="max-w-full max-h-[88svh] w-auto h-auto object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
