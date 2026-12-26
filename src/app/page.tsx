import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import WorksArchive, { type WorkCard } from "@/components/home/WorksArchive";
import ContactForm from "@/components/contact/ContactForm";
import { upcomingEvents } from "@/lib/events";
import { publishedWorks, CATEGORY_LABEL } from "@/lib/works";
import { fetchInstagramPosts } from "@/lib/instagram";
import { manualInstagramPhotos } from "@/lib/instagram-manual";

const INSTAGRAM_URL = "https://www.instagram.com/ishiyama_kensetsu/";
// トップに出すInstagramの投稿数（最新の投稿から自動。12/1 石山さんの指示で3件）
const IG_COUNT = 3;

export const metadata: Metadata = {
  title: "株式会社石山建設 | 家づくりで、物語をつくる",
  description:
    "北海道網走市の工務店・株式会社石山建設。新築・フルリフォームから大工造作まで、お客様の暮らしに合わせた「物語のある家づくり」をご提案します。",
};

// 施工事例の所在地は市町村まで（町名・番地は出さない）
function toArea(meta: string): string {
  const place = meta.split("/")[0].trim();
  const m = place.match(/^(.+?[市町村])/);
  return m ? m[1] : place;
}

const workCards: WorkCard[] = publishedWorks.map((w) => ({
  slug: w.slug,
  category: w.category,
  title: w.title,
  area: toArea(w.meta),
  label: CATEGORY_LABEL[w.category],
  photo: w.mainPhoto,
}));

// 終了したイベント（タイトル先頭【終了】）は募集中に出さない
const openEvents = upcomingEvents.filter((e) => !e.title.startsWith("【終了】"));

const craftPoints = [
  {
    title: "暮らしに合わせた造作",
    body: "キッチン・洗面台・収納まで、使う人の背丈や動き方に合わせて形を考えます。",
  },
  {
    title: "素材の質感を生かす",
    body: "木目や手ざわりなど、毎日ふれる部分の表情を大切にします。",
  },
  {
    title: "使い続けることを考える",
    body: "暮らしが変わっても使いやすいよう、先のことまで一緒に考えます。",
  },
];

const trustLinks = [
  {
    en: "Our Story",
    title: "私たちの想い",
    body: "創業からの歩みと、家づくりで大切にしていること。",
    href: "/concept",
  },
  {
    en: "Works",
    title: "施工事例",
    body: "新築とフルリフォーム、これまでの実際の仕事。",
    href: "/works",
  },
  {
    en: "Consultation",
    title: "住まいの相談",
    body: "土地や予算のことなど、決まっていない段階からご相談いただけます。",
    href: "/contact",
  },
  {
    en: "After Care",
    title: "お引渡し後のご相談",
    body: "お引渡し後の流れと、困ったときのご連絡先。",
    href: "/process",
  },
];

export default async function HomePage() {
  // APIトークンがあれば最新の投稿、なければ instagram-manual.ts の写真（既存と同じ仕組み）
  const igPosts = await fetchInstagramPosts(IG_COUNT);
  const igItems =
    igPosts.length > 0
      ? igPosts.map((p) => ({
          src: p.media_type === "VIDEO" ? (p.thumbnail_url ?? "") : p.media_url,
          href: p.permalink,
          external: true,
        }))
      : manualInstagramPhotos.map((m) => ({ src: m.photo, href: m.link ?? INSTAGRAM_URL, external: false }));

  return (
    <div className="bg-paper text-ink">
      {/* ② ヒーロー */}
      {/* スマホ：写真は横長のまま（家の形が分かるように）、文字と導線は写真の下。PC：写真を全面に敷く */}
      <section className="relative md:min-h-[85svh] overflow-hidden bg-sumi">
        <div className="relative mt-16 aspect-[4/3] md:mt-0 md:absolute md:inset-0 md:aspect-auto">
          <Image
            src="/images/stitch/hero-dusk.jpg"
            alt="夕暮れに灯りがともる、片流れ屋根の白い住まいの外観"
            fill
            priority
            sizes="100vw"
            quality={80}
            className="object-cover object-[45%_center]"
          />
          {/* 文字の読みやすさに必要な部分だけ暗くする（PCのみ） */}
          <div className="hidden md:block absolute inset-0 bg-gradient-to-l from-black/45 via-transparent to-black/20" />
        </div>

        <div className="relative z-10 md:min-h-[85svh] max-w-[1320px] mx-auto px-5 md:px-8 min-[1100px]:px-14 flex flex-col md:justify-between md:items-end pt-8 pb-12 md:pt-28 md:pb-12 min-[1100px]:pr-20">
          {/* PC：縦書きは右上、案内は右下。高さが足りないときは重ならずに下へ伸びる */}
          <div className="md:flex md:flex-row-reverse md:gap-8 md:items-start">
            <h1 className="font-serif text-white font-medium tracking-[0.12em] leading-[1.6] text-[1.75rem] sm:text-4xl md:[writing-mode:vertical-rl] md:text-[2.6rem] min-[1100px]:text-5xl md:leading-[1.9]">
              家づくりで、<br />物語をつくる。
            </h1>
            <p className="mt-4 md:mt-0 text-white/85 text-sm sm:text-base md:text-sm tracking-[0.12em] md:tracking-[0.08em] md:[writing-mode:vertical-rl] md:pt-12 leading-loose">
              網走・オホーツクの暮らしに、<br className="md:hidden" />住まいをつくる。
            </p>
          </div>

          {/* 右下の控えめな導線 */}
          <div className="mt-8 md:mt-10 md:w-[300px] bg-white/12 backdrop-blur-md border border-white/25 p-5 text-white">
            <p className="caption-en text-white/75 mb-3">Ishiyama Construction</p>
            <div className="flex flex-col gap-2">
              <Link href="/contact" className="flex items-center justify-between min-h-[44px] border-b border-white/30 text-sm tracking-[0.06em] hover:text-white/80">
                住まいのご相談 <span aria-hidden="true">→</span>
              </Link>
              <Link href="/works" className="flex items-center justify-between min-h-[44px] text-sm tracking-[0.06em] hover:text-white/80">
                施工事例を見る <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 販売中の住まい：BK-0023 小清水町南町の家（12/26 石山さんの指示）。
          文言は承認済みLPのもの。価格は税・契約条件と一緒に見せるため、ここには書かずLPで見てもらう。
          LPの掲載を終えるときは、このセクションも外す */}
      <section id="property" aria-labelledby="property-heading" className="bg-paper-subtle px-5 py-12 md:px-8 md:py-16 min-[1100px]:px-14">
        {/* LPは独立したHTML（route.ts）なので、Link ではなく通常のリンクで開く */}
        <a
          href="/property/koshimizu-minami"
          className="group stitch-container grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <div className="md:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden bg-paper-tag">
              <Image
                src="/property/koshimizu-minami/assets/exterior.jpg"
                alt="道路から見た黒い外壁と生け垣のある住まいの改修イメージ"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={75}
                className="object-cover object-[50%_53%]"
              />
            </div>
            <p className="text-xs text-ink-muted mt-2 text-right">減築リフォーム後のイメージ</p>
          </div>
          <div className="md:col-span-6">
            <p className="caption-en mb-4">Property</p>
            <p className="text-sm text-wood-text tracking-[0.04em]">小清水町南町の家　／　減築リフォーム</p>
            <h2 id="property-heading" className="stitch-heading text-ink mt-2">2階建てから平屋へ</h2>
            <p className="stitch-body text-ink-secondary mt-4">
              土地も、建物も、フルリフォームも。<br />
              新築のように、<br className="md:hidden" />家づくりを楽しめる中古住宅です。
            </p>
            <span className="inline-flex items-center gap-2 mt-6 min-h-[44px] text-sm text-ink tracking-[0.06em] border-b border-ink">
              物件の詳細・内覧のご案内 <span aria-hidden="true">→</span>
            </span>
          </div>
        </a>
      </section>

      {/* ③ 職人思想 */}
      <section id="craft" className="stitch-section">
        <div className="stitch-container grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <FadeIn>
            <div className="relative aspect-[4/3] md:aspect-[5/6] overflow-hidden bg-paper-tag">
              <Image
                src="/images/stitch/craft-cabinet.jpg"
                alt="木目を生かした造作の収納家具"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={75}
                className="object-cover"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="caption-en mb-5">Craftsman Philosophy</p>
            <h2 className="stitch-heading text-ink">素材を愛でる、<br />暮らしをつくる。</h2>
            <p className="stitch-body text-ink-secondary mt-6">
              木の表情や手に触れる質感まで。住まいの細部を、一つひとつ考えます。
            </p>
            <ul className="mt-10 border-t border-line">
              {craftPoints.map((p, i) => (
                <li key={p.title} className="py-6 border-b border-line flex gap-5">
                  <span className="font-caption text-wood-text text-sm pt-1" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-ink text-lg tracking-[0.04em]">{p.title}</h3>
                    <p className="text-ink-secondary text-[0.95rem] leading-relaxed mt-2">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/furniture" className="inline-flex items-center gap-2 mt-8 min-h-[44px] text-sm text-ink tracking-[0.06em] border-b border-ink">
              大工造作を見る <span aria-hidden="true">→</span>
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ④ 施工事例 */}
      <section id="works" className="stitch-section bg-paper-subtle">
        <div className="stitch-container">
          <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p className="caption-en mb-4">Architectural Archive</p>
              <h2 className="stitch-heading text-ink">施工事例</h2>
            </div>
            <Link href="/works" className="self-start sm:self-auto inline-flex items-center gap-2 min-h-[44px] text-sm text-ink tracking-[0.06em] border-b border-ink">
              すべての事例を見る <span aria-hidden="true">→</span>
            </Link>
          </FadeIn>
          <WorksArchive items={workCards} />
        </div>
      </section>

      {/* ⑤ 墨色セクション（温熱の数値は根拠確認まで載せない） */}
      <section id="warmth" className="stitch-section bg-sumi text-on-sumi">
        <div className="stitch-container grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
          <FadeIn className="md:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden bg-sumi-surface">
              <Image
                src="/images/stitch/interior-ldk.jpg"
                alt="ペンダント照明と木の梁がある、明るいリビングダイニング"
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                quality={75}
                className="object-cover"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.1} className="md:col-span-5">
            <p className="caption-en text-wood-accent mb-5">Warmth &amp; Comfort</p>
            <h2 className="stitch-heading">北国の暮らしに、<br />あたたかな居場所を。</h2>
            <div className="mt-10 space-y-8">
              <div>
                <h3 className="font-serif text-lg tracking-[0.04em]">灯りがつくる、くつろぎの時間</h3>
                <p className="text-on-sumi-secondary leading-relaxed mt-3 text-[0.95rem]">
                  日が短い季節こそ、家で過ごす時間が長くなります。光の入り方や灯りの位置まで、暮らし方に合わせて考えます。
                </p>
              </div>
              <div>
                <h3 className="font-serif text-lg tracking-[0.04em]">寒い季節の住まいを考える</h3>
                <p className="text-on-sumi-secondary leading-relaxed mt-3 text-[0.95rem]">
                  網走の冬を知る地元の工務店として、新築でもフルリフォームでも、寒さへの備えを一緒に考えます。
                </p>
              </div>
            </div>
            <Link href="/process" className="inline-flex items-center gap-2 mt-10 min-h-[44px] text-sm tracking-[0.06em] border-b border-on-sumi/60">
              家づくりの進め方を見る <span aria-hidden="true">→</span>
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ⑥ 信頼を伝える4つの入口 */}
      <section id="trust" className="stitch-section">
        <div className="stitch-container">
          <FadeIn className="mb-12">
            <p className="caption-en mb-4">About Us</p>
            <h2 className="stitch-heading text-ink">石山建設を、知っていただくために。</h2>
          </FadeIn>
          <ul className="grid grid-cols-1 sm:grid-cols-2 min-[1100px]:grid-cols-4 border-t border-line">
            {trustLinks.map((t) => (
              <li key={t.href + t.title} className="border-b border-line sm:odd:border-r min-[1100px]:border-r min-[1100px]:last:border-r-0">
                <Link
                  href={t.href}
                  className="group flex flex-col h-full p-6 md:p-8 hover:bg-paper-subtle transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink"
                >
                  <span className="caption-en">{t.en}</span>
                  <span className="mt-4 font-serif text-ink text-xl tracking-[0.04em]">{t.title}</span>
                  <span className="mt-3 text-ink-secondary text-sm leading-relaxed flex-1">{t.body}</span>
                  <span className="mt-6 text-ink text-sm" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Instagram（12/1 石山さんの指示で残す） */}
      {igItems.length > 0 && (
        <section id="instagram" className="stitch-section pt-0 md:pt-0 min-[1100px]:pt-0">
          <div className="stitch-container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
              <div>
                <p className="caption-en mb-4">Instagram</p>
                <h2 className="font-serif text-ink text-xl tracking-[0.04em]">現場と暮らしの記録</h2>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start sm:self-auto inline-flex items-center gap-2 min-h-[44px] text-sm text-ink tracking-[0.06em] border-b border-ink"
              >
                @ishiyama_kensetsu をフォロー <span aria-hidden="true">↗</span>
              </a>
            </div>
            <ul className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-5">
              {igItems.slice(0, IG_COUNT).map((item, i) => (
                <li key={item.href + i}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Instagramの投稿 ${i + 1}（新しいタブで開く）`}
                    className="group block relative aspect-square overflow-hidden bg-paper-tag focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    {item.external ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.src} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <Image
                        src={item.src}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 50vw, 33vw"
                        quality={70}
                        className="object-cover transition-transform duration-[450ms] [@media(hover:hover)]:group-hover:scale-[1.04]"
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ⑦ 見学会・相談予約（events.ts に受付中のイベントを足すと、ここに自動で出る） */}
      <section id="reserve" className="stitch-section bg-paper-subtle">
        <div className="stitch-container grid grid-cols-1 min-[1100px]:grid-cols-12 gap-12 min-[1100px]:gap-16">
          <div className="min-[1100px]:col-span-5">
            <p className="caption-en mb-4">Open House &amp; Consultation</p>
            <h2 className="stitch-heading text-ink">見学会・相談会</h2>

            <div className="mt-10">
              <h3 className="font-serif text-ink text-lg tracking-[0.04em]">見学会のご案内</h3>
              {openEvents.length > 0 ? (
                <ul className="mt-4 space-y-4">
                  {openEvents.map((e) => (
                    <li key={e.slug} className="bg-paper-surface border border-line">
                      {/* 写真の上に文字は重ねない */}
                      {e.mainPhoto && (
                        <div className="relative aspect-[3/2] overflow-hidden bg-paper-tag">
                          <Image
                            src={e.mainPhoto}
                            alt={e.mainPhotoAlt ?? e.title}
                            fill
                            sizes="(max-width: 1100px) 100vw, 40vw"
                            quality={75}
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="p-5">
                      <p className="text-xs text-ink-muted tracking-[0.06em]">{e.label ?? e.type}</p>
                      <p className="font-serif text-ink mt-1">{e.title}</p>
                      {e.lead && <p className="text-sm text-ink-secondary mt-2 leading-relaxed">{e.lead}</p>}
                      <p className="text-sm text-ink-secondary mt-2">{e.date}{e.time ? `　${e.time}` : ""}</p>
                      <Link href={`/events/${e.slug}`} className="inline-flex items-center gap-2 mt-3 min-h-[44px] text-sm text-ink border-b border-ink">
                        詳細・予約 <span aria-hidden="true">→</span>
                      </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-ink-secondary leading-relaxed text-[0.95rem]">
                  現在、受付中の見学会はありません。日程が決まりましたら、見学会・相談会のページでお知らせします。
                </p>
              )}
              <Link href="/events" className="inline-flex items-center gap-2 mt-4 min-h-[44px] text-sm text-ink border-b border-ink">
                見学会・相談会を見る <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="mt-12">
              <h3 className="font-serif text-ink text-lg tracking-[0.04em]">住まいのご相談</h3>
              <p className="mt-4 text-ink-secondary leading-relaxed text-[0.95rem]">
                新築・フルリフォーム・大工造作のご相談を受け付けています。お申し込みフォームのほか、フリーダイヤルでもどうぞ。
              </p>
              <p className="mt-4">
                <a href="tel:0800-222-1480" className="font-serif text-ink text-2xl tracking-[0.06em]">0800-222-1480</a>
              </p>
              <p className="text-xs text-ink-muted mt-1">平日 9:00〜17:30</p>
            </div>
          </div>

          {/* 既存の問い合わせフォーム（送信先・必須項目は既存のまま） */}
          <div className="min-[1100px]:col-span-7 bg-paper-surface border border-line p-6 md:p-10">
            <h3 className="font-serif text-ink text-lg tracking-[0.04em] mb-2">相談・見学会のお申し込み</h3>
            <p className="text-sm text-ink-secondary mb-8 leading-relaxed">
              お申し込みのあと、担当者から日時などをご連絡します。送信だけでは予約は確定しません。
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
