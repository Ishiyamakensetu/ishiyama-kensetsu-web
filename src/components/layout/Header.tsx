"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

// 各リンクは実在するページ、またはトップページの見出しへつなぐ
const navLinks = [
  { href: "/concept", label: "私たちの想い" },
  { href: "/works", label: "施工事例" },
  { href: "/process", label: "家づくりの仕事" },
  { href: "/#warmth", label: "性能と断熱" },
  { href: "/events", label: "見学会・相談会" },
  { href: "/company", label: "会社概要" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    // トップではヒーローを抜けたら背景を付ける
    const handleScroll = () =>
      setIsScrolled(window.scrollY > window.innerHeight * 0.6);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    if (isMenuOpen) {
      // 開いたら最初のリンクへフォーカス
      menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    } else if (wasOpen.current) {
      // 閉じたらメニューボタンへ戻す
      menuButtonRef.current?.focus();
    }
    wasOpen.current = isMenuOpen;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    if (isMenuOpen) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isMenuOpen]);

  // トップのヒーロー上だけ透明＋白文字。それ以外は生成り＋墨色文字
  const onHero = isHome && !isScrolled && !isMenuOpen;
  const headerBg = onHero
    ? "bg-transparent"
    : "bg-paper/92 backdrop-blur-[12px] border-b border-line";
  const textColor = onHero ? "text-white/90 hover:text-white" : "text-ink-secondary hover:text-ink";
  const barColor = onHero ? "bg-white" : "bg-ink";

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 pt-[env(safe-area-inset-top)] ${headerBg}`}
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 min-[1100px]:px-12">
        <div className="flex items-center justify-between h-16 min-[1100px]:h-20 gap-6">
          {/* ロゴ（正規ロゴ。ヒーロー上だけ既存サイトと同じ白表示） */}
          <Link href="/" className="flex items-center shrink-0" aria-label="株式会社石山建設 トップへ">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo.png"
              alt="石山建設"
              className="h-9 min-[1100px]:h-11 w-auto object-contain"
              style={onHero ? { filter: "brightness(0) invert(1)" } : undefined}
            />
          </Link>

          {/* PC ナビ */}
          <nav aria-label="メインメニュー" className="hidden min-[1100px]:flex items-center gap-7">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-[0.82rem] tracking-[0.06em] font-sans transition-colors py-2 ${
                    active ? (onHero ? "text-white" : "text-ink") : textColor
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className={`hidden sm:inline-flex items-center min-h-[44px] px-5 text-[0.8rem] font-sans tracking-[0.06em] transition-colors border ${
                onHero
                  ? "border-white/70 text-white hover:bg-white hover:text-ink"
                  : "border-ink bg-ink text-paper hover:bg-ink-secondary hover:border-ink-secondary"
              }`}
            >
              無料相談・見学会予約
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              className="min-[1100px]:hidden flex flex-col justify-center items-center gap-[5px] w-11 h-11 cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "メニューを閉じる" : "メニューを開く"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <span className={`block w-6 h-[1.5px] ${barColor} transition-transform duration-300 ${isMenuOpen ? "rotate-45 translate-y-[6.5px]" : ""}`} />
              <span className={`block w-6 h-[1.5px] ${barColor} transition-opacity duration-300 ${isMenuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-6 h-[1.5px] ${barColor} transition-transform duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
            </button>
          </div>
        </div>
      </div>
    </header>

      {/* スマホメニュー：header の外に置く（header の backdrop-filter の中だと fixed の高さが 0 になり、開いても見えなくなるため） */}
      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!isMenuOpen}
        className="min-[1100px]:hidden fixed inset-x-0 bottom-0 top-[calc(4rem+env(safe-area-inset-top))] bg-paper z-40 overflow-y-auto pb-[env(safe-area-inset-bottom)]"
      >
        <nav aria-label="メインメニュー（スマホ）" className="flex flex-col px-5 py-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="py-4 text-base font-sans text-ink border-b border-line"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setIsMenuOpen(false)}
            className="mt-8 bg-ink text-paper text-center py-4 tracking-[0.06em]"
          >
            無料相談・見学会予約
          </Link>
          <a href="tel:0800-222-1480" className="mt-4 text-center py-3 text-ink-secondary text-sm">
            フリーダイヤル 0800-222-1480（平日 9:00〜17:30）
          </a>
        </nav>
      </div>
    </>
  );
}
