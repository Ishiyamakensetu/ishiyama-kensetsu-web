# 株式会社石山建設 コーポレートサイト

北海道網走市の工務店・株式会社石山建設のコーポレートサイトです。
コンセプトは「家づくりで、物語をつくる」。

- **公開URL**: https://www.ishiyama-kensetsu.jp
- **リポジトリ**: https://github.com/Tsubasa-Kato-2/ishiyama-kensetsu-web
- **ホスティング**: Vercel（`main` ブランチへのpushで自動デプロイ）

---

## 1. 開発環境の立ち上げ

Node.js 20以上が必要です。

```bash
npm install
npm run dev
```

http://localhost:3000 で確認できます。

### ビルド確認

```bash
npm run build -- --webpack
```

> **注意**: ローカルでビルド確認するときは `--webpack` を付けてください。
> Next.js 16はデフォルトでTurbopackを使いますが、日本語フォントの扱いで
> 差異が出ることがあります。Vercel側のビルドは `npm run build` のまま
> 正常に動作しています。

---

## 2. 技術スタック

| 項目 | 内容 |
|---|---|
| フレームワーク | Next.js 16.2.7（App Router） |
| 言語 | TypeScript |
| スタイル | Tailwind CSS v4 |
| アニメーション | Framer Motion |
| フォーム | Formspree（`@formspree/react`） |
| ホスティング | Vercel |

Tailwind v4を使っているため、**カラーやフォントの定義は
`tailwind.config.js` ではなく `src/app/globals.css` の `@theme {}` ブロック**にあります。
v3の設定ファイルを探しても存在しません。

---

## 3. ディレクトリ構成

```
src/
├── app/                    ページ（App Router）
│   ├── page.tsx            トップページ
│   ├── layout.tsx          全ページ共通のメタ情報・ヘッダー・フッター
│   ├── sitemap.ts          サイトマップ（/sitemap.xml として自動生成）
│   ├── icon.png            ファビコン（このファイルを差し替えるだけで変わる）
│   ├── globals.css         Tailwindのテーマ定義（色・フォント）
│   ├── works/              施工事例の見た目（データは lib/works.ts）
│   ├── events/             イベント・ブログ（一覧 + 詳細）
│   ├── news/[slug]/        お知らせ詳細
│   ├── concept/            私たちの想い
│   ├── process/            家づくりの進め方
│   ├── furniture/          大工造作
│   ├── company/            会社概要
│   ├── contact/            お問い合わせ
│   └── privacy/            プライバシーポリシー
├── components/             UIコンポーネント
└── lib/                    コンテンツのデータ（下記参照）

public/images/              画像（用途ごとにフォルダ分け）
```

---

## 4. コンテンツの編集方法

**このサイトにCMSはありません。** 内容の更新はソースコードを直接編集して
pushする方式です。どこを触ればいいかを用途別にまとめます。

> **スタッフがお知らせ・イベント・写真を更新する場合**は、
> [`docs/更新マニュアル.md`](docs/更新マニュアル.md) を参照してください。
> ブラウザのGitHub画面だけで、プレビュー確認つきで更新できる手順です。

### 施工事例

**`src/lib/works.ts` の1ファイルで完結**します。一覧ページと詳細ページの
両方がこのファイルを読んでいるため、ここだけを編集すれば両方に反映されます。

配列の**上から順に一覧へ並ぶ**ので、新しい事例は先頭に追加してください。

主な項目は次のとおりです。

| 項目 | 説明 |
|---|---|
| `slug` | URLになる。半角英小文字・数字・ハイフンのみ。重複不可 |
| `published` | `false` にすると一覧に出ない（公開前の下書き用。URL直打ちでは見られる） |
| `category` | `"new"`（新築）か `"renovation"`（フルリフォーム）。**表示ラベルは自動で決まる** |
| `mainPhoto` | 一覧のサムネイルと詳細のメイン写真を兼ねる |
| `photos` | 新築の完成写真。フルリフォームでは使わない |
| `before` / `after` | フルリフォームのビフォーアフター。新築では省略可 |
| `quote` | お施主様の声。書かなければセクションごと非表示 |

`category` によって詳細ページの構成が変わります。

```
new        → 概要 → photos（写真ギャラリー）→ quote
renovation → 概要 → before → before.photos → after → after.photos → quote
```

> **`proposal` は現在どのページにも表示されていません。**
> データとしては全事例に入っていますが、詳細ページに描画箇所がありません。
> 表示したい場合は `src/app/works/[slug]/page.tsx` にセクションの追加が必要です。

### イベント・ブログ・お知らせ

| 内容 | ファイル |
|---|---|
| 見学会などのイベント | `src/lib/events.ts` |
| ブログ記事 | `src/lib/blogs.ts` |
| トップページのお知らせ | `src/lib/news.ts` |
| 大工造作の施工例 | `src/app/furniture/page.tsx` |
| ミッション・ビジョン・バリュー | `src/lib/mvv.ts` |

イベントの `eventDates` は、詳細ページのカレンダー表示に使う日付の配列です。
終了したイベントはタイトルの先頭に `【終了】` を付けて運用しています。

### Instagram

`src/lib/instagram-manual.ts` に投稿URLと画像を手動で登録しています。
API連携（`src/lib/instagram.ts`）のコードも残っていますが、
アクセストークンの期限管理が必要なため現在は手動運用です。

---

## 5. 画像の扱い（重要）

**画像は必ず縮小してからコミットしてください。**

一度、元データをそのまま入れた結果、`public/` が414MBまで膨らんだことが
あります（最大18MB/枚）。現在は全画像を以下の基準に統一しています。

| 項目 | 基準 |
|---|---|
| 長辺 | 1920px |
| JPEG品質 | 82 |
| 目安のファイルサイズ | 200〜500KB |

Next.jsの `<Image>` がVercel側で自動圧縮・WebP変換しますが、
**施工事例の写真拡大表示（ライトボックス）は元画像をそのまま読み込む**ため、
元データが重いとそこで直撃します。

### 縮小の手順

Windowsなら PowerShell で完結します（`scripts/` に置いていないため、
必要に応じて下記を使ってください）。

```powershell
Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile("入力.jpg")
$scale = [Math]::Min(1.0, 1920 / [Math]::Max($img.Width, $img.Height))
$bmp = New-Object System.Drawing.Bitmap([int]($img.Width*$scale), [int]($img.Height*$scale))
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.DrawImage($img, 0, 0, $bmp.Width, $bmp.Height); $g.Dispose()
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | ? { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [int64]82)
$bmp.Save("出力.jpg", $codec, $ep); $bmp.Dispose(); $img.Dispose()
```

Squoosh（https://squoosh.app/）などのWebツールでも構いません。

### 命名規則

```
public/images/works/<slug>-01-exterior.jpg    メイン写真
public/images/works/<slug>-02.jpg 〜          アフター写真（連番）
public/images/works/<slug>-before-01.jpg 〜   ビフォー写真（連番）
```

---

## 6. デプロイ

`main` ブランチにpushすると Vercel が自動でビルド・デプロイします。
数分で本番に反映されます。手動の操作は不要です。

```bash
git add <ファイル>
git commit -m "変更内容"
git push origin main
```

---

## 7. 引き継ぎが必要な外部サービス

以下のアカウントは**別途、権限の移管または認証情報の共有が必要**です。
このリポジトリには認証情報を一切含めていません。

| サービス | 用途 | 引き継ぎ時の作業 |
|---|---|---|
| **GitHub** | ソースコード管理 | リポジトリへのコラボレーター追加、または所有権移譲 |
| **Vercel** | ホスティング | プロジェクトへのメンバー追加、またはTransfer |
| **お名前.com** | ドメイン（ishiyama-kensetsu.jp）| アカウント情報の共有。ネームサーバーはVercel（`ns1.vercel-dns.com` / `ns2.vercel-dns.com`）を指定済み |
| **Formspree** | 問い合わせ・来場予約フォーム | アカウント共有（フォームID: `xbdvjjrv`、お問い合わせと来場予約で共用） |
| **Googleカレンダー** | 見学会の予約状況表示 | 対象カレンダーの編集権限を付与。埋め込みIDは `src/components/events/GoogleCalendarEmbed.tsx` に直書き |
| **Google Search Console** | 検索流入の確認 | プロパティへのユーザー追加。認証コードは `src/app/layout.tsx` の `verification.google` |
| **Instagram** | 投稿の掲載 | アカウント情報の共有 |

### 環境変数

`.env.local`（Git管理外）に以下を設定しています。

```
INSTAGRAM_ACCESS_TOKEN=...
```

現在Instagramは手動運用のため、**このトークンがなくてもサイトは正常に動作します**。
API連携を再開する場合のみ必要です。新しい担当者には別途安全な方法で共有してください。

---

## 8. 引き継ぎ時のチェックリスト

### 止まると困るもの（優先）

- [ ] **ドメインの有効期限と自動更新**を確認（お名前.com）。切れるとサイトもメール認証も止まり、最悪ドメインを失う
- [ ] **問い合わせの通知先メール**を確認（Formspree）。個人のアドレスだと、その人が離れた時点で問い合わせが届かなくなる
- [ ] 各サービスの**登録メールアドレスが会社管理のものか**を確認。個人アドレスで登録されたものは会社のアドレスに変更する
- [ ] GitHubリポジトリが**個人アカウント（`Tsubasa-Kato-2`）の所有**である点を確認。必要なら会社のOrganizationへ移す
- [ ] Vercelのプランを確認。無料のHobbyプランは規約上**個人・非商用向け**のため、会社サイトはProプランが想定されている
- [ ] 各サービスの**二段階認証の復旧コード**の保管場所を決める

### アクセス権の付与

- [ ] GitHubリポジトリへのアクセス権を付与（リポジトリは意図的にPublic運用。下書きも外部から読める点に注意）
- [ ] Vercelプロジェクトへのアクセス権を付与
- [ ] お名前.comのアカウント情報を共有
- [ ] Formspreeのアカウント情報を共有
- [ ] Googleカレンダーの編集権限を付与
- [ ] Google Search Consoleにユーザー追加
- [ ] Instagramアカウント情報を共有
- [ ] `.env.local` の内容を安全な方法で共有（必要な場合のみ）

### データ

- [ ] **撮影した元写真（高解像度）**を会社の共有ドライブ等に保管。リポジトリにはWeb用に縮小した版しかなく、チラシや印刷物には使えない

---

## 9. 既知の課題・申し送り

| 項目 | 内容 |
|---|---|
| **フォームの自動返信なし** | Formspreeの無料プランは自動返信に非対応です。有料プランへの変更、またはWeb3Forms等への移行が必要 |
| **ヒーロー画像の `unoptimized`** | `src/components/ui/HeroSlider.tsx` でVercelの画像最適化をバイパスしています。元画像が3.9MBで最適化に失敗したための対処でしたが、現在は289KBまで縮小済みのため、この指定を外せばWebP変換が効いてさらに軽くなります |
| **`proposal` が未表示** | 施工事例の「石山建設の提案」データは全事例に入っていますが、詳細ページに描画箇所がなく表示されていません。活かす場合はセクションの追加が必要です |
| **`washroom-custom`** | 写真が未設定のまま `published: false` で残っている事例です。公開予定がなければ削除可 |
| **お施主様の声** | 一部の施工事例（winter-renovation / open-ldk / custom-kitchen / inherited-home）は未掲載です。`quote` フィールドに追記すると表示されます |
| **スタッフ写真** | 会社概要のスタッフ写真が未設定です |
| **LINE連携** | 未対応。URLが決まり次第の対応を想定しています |
