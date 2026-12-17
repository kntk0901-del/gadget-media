import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Feed } from "@/components/feed";
import { Empty, PageHeader } from "@/components/ui/primitives";
import { searchArticles } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "検索",
  description: "キュレーションされたガジェット記事を検索。",
  robots: { index: false },
};

export default async function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams.q || "").trim();
  const items = q ? await searchArticles(q, 60) : [];

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-screen-xl px-4 pb-8 pt-8 lg:px-8">
        <PageHeader title={q ? `「${q}」の検索結果` : "検索"} lead={q ? `${items.length}件見つかりました` : "ブランド名・製品名・トピックで探せます"} />

        <form action="/search" className="mb-10 flex max-w-2xl gap-2">
          <input name="q" defaultValue={q} placeholder="例: Anker GaN、Pixel 10、ロボット掃除機…"
                 aria-label="検索キーワード" className="min-w-0 flex-1 rounded-full bg-bg-soft px-5 py-3 text-base placeholder:text-ink-muted focus:bg-bg focus:outline focus:outline-2 focus:outline-accent" />
          <button className="shrink-0 rounded-full bg-ink px-6 py-3 text-sm font-bold text-bg hover:bg-accent">検索</button>
        </form>

        {q ? (items.length ? <Feed items={items} columns={3} /> : <Empty>「{q}」に一致する記事はありませんでした。別のキーワードでお試しください。</Empty>) : null}
      </main>
      <Footer />
    </>
  );
}
