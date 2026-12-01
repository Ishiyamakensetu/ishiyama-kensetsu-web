"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export type WorkCard = {
  slug: string;
  category: "new" | "renovation";
  title: string;
  /** 市町村まで（町名・番地は出さない） */
  area: string;
  label: string;
  photo?: string;
};

const FILTERS: { key: "all" | "new" | "renovation"; label: string }[] = [
  { key: "all", label: "すべて" },
  { key: "new", label: "新築・注文住宅" },
  { key: "renovation", label: "フルリフォーム" },
];

const MAX = 5;

export default function WorksArchive({ items }: { items: WorkCard[] }) {
  const [filter, setFilter] = useState<"all" | "new" | "renovation">("all");

  // データのない分類は出さない
  const filters = FILTERS.filter(
    (f) => f.key === "all" || items.some((w) => w.category === f.key)
  );
  const shown = items
    .filter((w) => filter === "all" || w.category === filter)
    .slice(0, MAX);

  return (
    <div>
      <div role="group" aria-label="施工事例の分類" className="flex flex-wrap gap-2 mb-10">
        {filters.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.key)}
              className={`min-h-[44px] px-5 text-sm font-sans tracking-[0.06em] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                active
                  ? "bg-ink text-paper border-ink"
                  : "bg-transparent text-ink-secondary border-line hover:border-ink hover:text-ink"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-12 md:gap-y-16">
        {shown.map((w, i) => {
          // PC：1段目は大小の2カラム、3件目は横長、以降は2カラム
          const span =
            i === 0 ? "md:col-span-7" : i === 1 ? "md:col-span-5 md:mt-24" : i === 2 ? "md:col-span-12" : "md:col-span-6";
          const ratio = i === 2 ? "aspect-[4/3] md:aspect-[21/9]" : i === 1 ? "aspect-[4/5]" : "aspect-[4/3]";
          return (
            <li key={w.slug} className={span}>
              <Link
                href={`/works/${w.slug}`}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <div className={`relative overflow-hidden bg-paper-tag ${ratio}`}>
                  {w.photo && (
                    <Image
                      src={w.photo}
                      alt=""
                      fill
                      sizes={i === 2 ? "(max-width: 768px) 100vw, 1240px" : "(max-width: 768px) 100vw, 60vw"}
                      quality={72}
                      className="object-cover transition-transform duration-[450ms] ease-out [@media(hover:hover)]:group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
                    />
                  )}
                </div>
                <div className="mt-5">
                  <p className="text-xs font-sans tracking-[0.08em] text-ink-muted">
                    {w.label}　／　{w.area}
                  </p>
                  <h3 className="mt-2 font-serif text-ink text-lg leading-relaxed tracking-[0.03em] group-hover:underline underline-offset-4 decoration-1">
                    {w.title}
                  </h3>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
