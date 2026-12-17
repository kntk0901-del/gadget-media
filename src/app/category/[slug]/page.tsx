import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Feed } from "@/components/feed";
import { FeedFilters } from "@/components/filters";
import { PageHeader, SectionHeader } from "@/components/ui/primitives";
import { getByCategory, getCategories } from "@/lib/queries";
import { getGuidesForCategory } from "@/lib/guides";

export const revalidate = 600;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const cats = await getCategories();
  const c = cats.find((x) => x.slug === params.slug);
  if (!c) return { title: "Category" };
  return {
    title: `${c.name} の最新記事`,
    description: c.description ?? `${c.name} のキュレーション記事。`,
    alternates: { canonical: `/category/${c.slug}` },
  };
}

export default async function CategoryPage({
  params, searchParams,
}: { params: { slug: string }; searchParams: { sort?: string } }) {
  const cats = await getCategories();
  const cat = cats.find((c) => c.slug === params.slug);
  if (!cat) notFound();
  const sort = (searchParams.sort === "fresh" ? "fresh" : "score") as "fresh" | "score";
  const items = await getByCategory(params.slug, { limit: 60, sort });
  const guides = getGuidesForCategory(params.slug);

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-screen-xl px-4 pb-8 pt-8 lg:px-8">
        <PageHeader title={cat.name} lead={cat.description}>
          <FeedFilters categories={cats} />
        </PageHeader>
        {guides.length > 0 && (
          <section className="mb-12">
            <SectionHeader tag="GUIDE" title="選び方ガイド" />
            <div className="grid gap-3 sm:grid-cols-2">
              {guides.map((g) => (
                <Link
                  key={g.frontmatter.slug}
                  href={`/guide/${g.frontmatter.slug}`}
                  className="group flex flex-col gap-1.5 rounded-lg bg-bg-soft p-5 transition-colors hover:bg-bg-elev"
                >
                  <div className="text-xs text-ink-muted">{g.frontmatter.publishedAt}</div>
                  <div className="text-base font-bold leading-snug text-ink group-hover:text-accent line-clamp-2 md:text-lg">
                    {g.frontmatter.title}
                  </div>
                  <p className="text-xs text-ink-soft line-clamp-2">{g.frontmatter.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <SectionHeader tag={params.slug.toUpperCase()} title={sort === "fresh" ? "新着順" : "注目順"} accessory={`${items.length}件`} />
        <Feed items={items} columns={3} />
      </main>
      <Footer />
    </>
  );
}
