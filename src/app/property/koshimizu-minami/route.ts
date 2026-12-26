import { readFile } from "node:fs/promises";
import path from "node:path";

// BK-0023「小清水町南町の家」のLP（承認済み v28）。
// 公式HPの共通ヘッダー・フッターを付けず、lp.html をそのまま1ページとして返す。
// 社内確認中：公開の承認が出るまで noindex のまま。サイトマップ・メニューにも載せない。
export const dynamic = "force-static";

export async function GET() {
  const html = await readFile(
    path.join(process.cwd(), "src/app/property/koshimizu-minami/lp.html"),
    "utf-8",
  );
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
    },
  });
}
