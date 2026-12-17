import Link from "next/link";

const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "GADGET//WIRE";

const CATEGORIES = [
  { slug: "smartphones", label: "スマートフォン" },
  { slug: "charging",    label: "スマホ周辺機器" },
  { slug: "appliances",  label: "家電" },
  { slug: "wearables",   label: "ウェアラブル" },
  { slug: "ebikes",      label: "e-bike" },
  { slug: "other",       label: "その他ガジェット" },
];

export function Footer() {
  return (
    <footer className="mt-20 bg-bg-soft">
      <div className="mx-auto grid max-w-screen-xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] lg:px-8">
        <div>
          <div className="text-lg font-bold tracking-tight">{SITE_NAME}</div>
          <p className="mt-3 max-w-md text-sm text-ink-soft">
            ハードガジェットの新着を毎日まとめています。掲載するのは要約とリンクのみで、本文は各媒体でお読みください。記事の権利は元媒体に帰属します。
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold">カテゴリ</h4>
          <ul className="space-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}><Link href={`/category/${c.slug}`} className="text-ink-soft hover:text-ink hover:underline">{c.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold">さがす</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/latest" className="text-ink-soft hover:text-ink hover:underline">新着記事</Link></li>
            <li><Link href="/featured" className="text-ink-soft hover:text-ink hover:underline">今日のピックアップ</Link></li>
            <li><Link href="/guide" className="text-ink-soft hover:text-ink hover:underline">選び方ガイド</Link></li>
            <li><Link href="/search" className="text-ink-soft hover:text-ink hover:underline">検索</Link></li>
            <li><a href="/feed.xml" className="text-ink-soft hover:text-ink hover:underline">RSS</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-line">
        <div className="mx-auto max-w-screen-xl px-4 py-4 text-xs text-ink-muted lg:px-8">
          © {new Date().getFullYear()} {SITE_NAME}
        </div>
      </div>
    </footer>
  );
}
