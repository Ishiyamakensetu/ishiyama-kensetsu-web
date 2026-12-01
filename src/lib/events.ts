export type EventItem = {
  id: number;
  slug: string;
  type: string;
  title: string;
  date: string;
  time: string;
  place: string;
  /** 定員・受付方式。根拠がなければ空文字にする（詳細ページで非表示） */
  capacity: string;
  desc: string;
  tags: string[];
  /** 詳細ページの種別表示（省略時は type） */
  label?: string;
  /** 詳細ページの見出しコピー（H1の下に出す） */
  lead?: string;
  mainPhoto?: string;
  mainPhotoAlt?: string;
  /** SNSで共有されたときの画像（1200×630） */
  ogImage?: string;
  /** 詳細ギャラリー。src・alt・説明。縦写真は portrait: true */
  gallery?: { src: string; alt: string; caption?: string; portrait?: boolean }[];
  photos?: string[];
  /** 外部の予約フォーム（Googleフォームなど）。あれば、HPの予約フォームの代わりにこちらへ案内する */
  reservationUrl?: string;
  body?: string;
  eventDates?: string[]; // カレンダー表示用 ISO形式 "2026-07-04"
};

export const upcomingEvents: EventItem[] = [
  {
    id: 2,
    slug: "koyogaoka-open-house-2026",
    type: "見学会",
    label: "新築完成見学会",
    title: "新築完成見学会｜網走市向陽ヶ丘",
    lead: "薪ストーブと、猫と暮らす吹き抜けの家。",
    date: "2026年12月5日（土）・6日（日）",
    time: "各日10:00〜17:00",
    place: "網走市向陽ヶ丘2丁目",
    capacity: "", // 定員・受付方式は未確定（確定資料が見つかるまで出さない）
    // Instagramと同じGoogleフォームで受け付ける（12/2 石山さんの指示。申し込みを1か所に集める）
    reservationUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfpK6fdgwdkRKx4jAS-NtM4Vw3-43nFpEvv5DqoOXSKrrcPNQ/viewform",
    desc: "梁のある吹き抜け、薪ストーブのあるリビング、猫が歩く高い場所。網走市向陽ヶ丘で、暮らしの工夫を感じられる新築住宅をご覧いただけます。",
    tags: ["新築完成見学会", "網走市", "薪ストーブ", "吹き抜け", "猫と暮らす家"],
    // 会場写真（12/1 石山さん提供）。人物が写る写真は掲載の了承を確認するまで使わない
    mainPhoto: "/images/events/koyogaoka-living-main.webp",
    mainPhotoAlt: "梁のある吹き抜けと薪ストーブ、ダイニングがつながる室内",
    ogImage: "/images/events/koyogaoka-og.jpg",
    gallery: [
      { src: "/images/events/koyogaoka-atrium-stairs.webp", alt: "梁と階段が見える吹き抜けのリビング", caption: "吹き抜けと階段がつながる空間。", portrait: true },
      { src: "/images/events/koyogaoka-stove.webp", alt: "タイル張りの炉台に置かれた薪ストーブ", caption: "薪ストーブのあるリビング。" },
      { src: "/images/events/koyogaoka-cat-beam.webp", alt: "吹き抜けの梁の上にいる猫", caption: "高い場所も、猫の居場所に。" },
      { src: "/images/events/koyogaoka-cat-walk.webp", alt: "吹き抜けの高い場所を歩く猫", caption: "高い場所も、猫の居場所に。", portrait: true },
    ],
    body: "薪ストーブと、猫と暮らす吹き抜けの家。\n\n網走市向陽ヶ丘で、新築住宅の完成見学会を開催します。\n\n梁が見える吹き抜けと、薪ストーブのあるリビング。ダイニングからつながる空間や、高い場所を歩く猫の姿に、この家の暮らしが感じられます。\n\n写真だけでは伝わりにくい広がりや素材の質感を、実際の住まいでご覧ください。\n\n開催日：2026年12月5日（土）・6日（日）\n時間：各日10:00〜17:00\n会場：網走市向陽ヶ丘2丁目\n\nご来場については、下の案内をご確認ください。",
    eventDates: ["2026-12-05", "2026-12-06"],
  },
  {
    id: 1,
    slug: "sauna-renovation-viewing",
    type: "見学会",
    title: "【終了】フルリフォーム完成見学会",
    date: "2026年7月11日（土）〜17日（金）・20日（月・祝）",
    time: "10:00〜17:00",
    place: "〒093-0042 北海道網走市潮見5丁目121-45",
    capacity: "予約制",
    desc: "いつでも整えるサウナがある家見てみませんか？お気軽にご予約ください。",
    tags: ["フルリフォーム", "家サウナ", "造作洗面化粧台"],
    mainPhoto: "/images/events/sauna-renovation-viewing-main.jpg",
    photos: [],
    body: "いつでも整えるサウナがある家を、完成見学会としてご公開します。\n\nフルリフォームで実現した造作洗面化粧台や、こだわりの家サウナなど、見どころの多いお住まいです。実際の空間を体感できる貴重な機会ですので、お気軽にご予約ください。",
    eventDates: ["2026-07-11", "2026-07-12", "2026-07-13", "2026-07-14", "2026-07-15", "2026-07-16", "2026-07-17", "2026-07-20"],
  },
];
