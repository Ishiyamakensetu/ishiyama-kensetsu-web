import Link from "next/link";

const siteLinks = [
  { href: "/concept", label: "私たちの想い" },
  { href: "/works", label: "施工事例" },
  { href: "/furniture", label: "大工造作" },
  { href: "/process", label: "家づくりの進め方" },
  { href: "/events", label: "見学会・相談会" },
  { href: "/company", label: "会社概要" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-paper-subtle text-ink-secondary border-t border-line">
      <div className="max-w-[1240px] mx-auto px-5 md:px-8 min-[1100px]:px-14 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* 会社概要 */}
          <div>
            <p className="caption-en mb-4">Company</p>
            <Link href="/" className="inline-block mb-4 text-ink font-serif text-lg tracking-[0.08em]">
              株式会社石山建設
            </Link>
            <address className="not-italic text-sm leading-relaxed space-y-1">
              <p>北海道網走市北3条西4丁目13番地3</p>
              <p>
                フリーダイヤル <a href="tel:0800-222-1480" className="underline-offset-4 hover:underline">0800-222-1480</a>
              </p>
              <p className="text-ink-muted text-xs">平日 9:00〜17:30</p>
            </address>
          </div>

          {/* サイトリンク */}
          <div>
            <p className="caption-en mb-4">Site Map</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-1 text-sm hover:text-ink transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 相談・予約 */}
          <div>
            <p className="caption-en mb-4">Contact</p>
            <p className="text-sm leading-relaxed mb-5">
              住まいのご相談、見学会のご予約は、お問い合わせフォームまたはお電話でどうぞ。
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center min-h-[48px] px-6 bg-ink text-paper text-sm tracking-[0.06em] hover:bg-ink-secondary transition-colors"
            >
              無料相談・見学会予約
            </Link>
            <div className="mt-6">
              <a
                href="https://www.instagram.com/ishiyama_kensetsu/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:text-ink transition-colors"
              >
                Instagram @ishiyama_kensetsu
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="max-w-[1240px] mx-auto px-5 md:px-8 min-[1100px]:px-14 py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-ink-muted pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
          <p>© {year} 株式会社石山建設</p>
          <Link href="/privacy" className="hover:text-ink transition-colors">
            プライバシーポリシー
          </Link>
        </div>
      </div>
    </footer>
  );
}
