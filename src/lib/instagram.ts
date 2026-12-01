export type InstagramPost = {
  id: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url: string;
  thumbnail_url?: string;
  permalink: string;
  caption?: string;
  timestamp: string;
};

// Instagram（@ishiyama_kensetsu）のID。秘密ではない（Metaのビジネス設定に表示される番号）
const DEFAULT_IG_USER_ID = "17841404242472001";

/**
 * 最新の投稿を取得する。1時間ごとに更新。
 * 鍵（INSTAGRAM_ACCESS_TOKEN）は Vercel の環境変数に入れる（ソースには書かない）。
 * - Metaのシステムユーザー（ishiyama-hp-bot）の鍵：graph.facebook.com 経由（期限なし）
 * - 古い形式のInstagramログインの鍵：INSTAGRAM_API=instagram を設定すると graph.instagram.com 経由
 */
export async function fetchInstagramPosts(limit = 6): Promise<InstagramPost[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return [];

  const fields = "id,media_type,media_url,thumbnail_url,permalink,caption,timestamp";
  const userId = process.env.INSTAGRAM_USER_ID || DEFAULT_IG_USER_ID;
  const url =
    process.env.INSTAGRAM_API === "instagram"
      ? `https://graph.instagram.com/me/media?fields=${fields}&limit=${limit}`
      : `https://graph.facebook.com/v21.0/${userId}/media?fields=${fields}&limit=${limit}`;

  try {
    const res = await fetch(url, {
      // 鍵はURLに入れず、ヘッダーで送る（ログに残りにくくする）
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 3600 }, // 1時間キャッシュ
    });
    if (!res.ok) {
      console.error("Instagram API error:", res.status);
      return [];
    }
    const json = await res.json();
    // 画像の取れない投稿（著作権で非表示など）は除く
    return ((json.data ?? []) as InstagramPost[]).filter((p) =>
      p.media_type === "VIDEO" ? !!p.thumbnail_url : !!p.media_url
    );
  } catch (err) {
    console.error("Instagram fetch failed:", err instanceof Error ? err.message : err);
    return [];
  }
}
