import { readFile } from "node:fs/promises";
import path from "node:path";

// BK-0023「小清水町南町の家」のLP（承認済み v28）。
// 公式HPの共通ヘッダー・フッターを付けず、lp.html をそのまま1ページとして返す。
// 2026-12-26 公開（社長承認）。サイトマップには載せる。トップページ（page.tsx の #property）から案内している。
// 取引条件の有効期限は掲載日から3か月。更新・終了のときは lp.html の掲載日も見直す。
export const dynamic = "force-static";

export async function GET() {
  const html = await readFile(
    path.join(process.cwd(), "src/app/property/koshimizu-minami/lp.html"),
    "utf-8",
  );
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}
