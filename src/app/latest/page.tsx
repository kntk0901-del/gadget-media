import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Feed } from "@/components/feed";
import { PageHeader, SectionHeader } from "@/components/ui/primitives";
import { FeedFilters } from "@/components/filters";
import { getCategories, getLatestArticles, getByCategory } from "@/lib/queries";

export const revalidate = 300;
export const metadata = {
  title: "新着記事",
  description: "全ソース横断、新着順のガジェット記事フィード。",
};

export default async function LatestPage({ searchParams }: { searchParams: { cat?: string; sort?: string } }) {
  const cats = await getCategories();
  const sort = (searchParams.sort === "fresh" ? "fresh" : "score") as "fresh" | "score";
  const items = searchParams.cat
    ? await getByCategory(searchParams.cat, { limit: 60, sort })
    : await getLatestArticles(60);

  const catLabel = searchParams.cat ? cats.find(c => c.slug === searchParams.cat)?.name : null;

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-screen-xl px-4 pb-8 pt-8 lg:px-8">
        <PageHeader title="新着記事" lead="すべての掲載元の新着を、毎日まとめて更新しています。">
          <FeedFilters categories={cats} />
        </PageHeader>
        <SectionHeader tag="ALL" title={catLabel ?? "すべてのカテゴリ"} accessory={`${items.length} 件`} />
        <Feed items={items} columns={3} />
      </main>
      <Footer />
    </>
  );
}
