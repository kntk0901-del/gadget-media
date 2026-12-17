import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Feed } from "@/components/feed";
import { PageHeader, SectionHeader } from "@/components/ui/primitives";
import { getFeaturedArticles, getTopArticles } from "@/lib/queries";

export const revalidate = 300;
export const metadata = {
  title: "今日のピックアップ — 編集部選",
  description: "編集部が選ぶ、今日のハードガジェット注目記事。",
};

export default async function FeaturedPage() {
  const [featured, top] = await Promise.all([
    getFeaturedArticles(8),
    getTopArticles(30),
  ]);
  const rest = top.filter((a) => !featured.find((f) => f.id === a.id));

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-screen-xl px-4 pb-8 pt-8 lg:px-8">
        <PageHeader title="今日のピックアップ" lead="編集スコアと人の目で選んだ、今日の注目記事です。" />

        {featured.length > 0 && (
          <section className="mb-14">
            <SectionHeader tag="A // FEATURED" title="注目" />
            <Feed items={featured} columns={3} sticker={false} />
          </section>
        )}

        <section>
          <SectionHeader tag="B // TOP SCORED" title="直近72時間でよく読まれている記事" />
          <Feed items={rest} columns={3} />
        </section>
      </main>
      <Footer />
    </>
  );
}
