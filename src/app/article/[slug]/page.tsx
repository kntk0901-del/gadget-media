import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ArticleCard } from "@/components/article-card";
import { Badge, Hr, Pill, SectionHeader } from "@/components/ui/primitives";
import { getArticleBySlug, getRelatedArticles, getSameSourceArticles } from "@/lib/queries";
import { createSupabaseServer } from "@/lib/supabase/server";
import { getGuidesForCategory } from "@/lib/guides";
import { timeAgo } from "@/lib/utils";

export const revalidate = 900;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const a = await getArticleBySlug(params.slug);
  if (!a) return { title: "Article" };
  return {
    title: a.title,
    description: a.short_summary ?? a.editorial_note ?? undefined,
    alternates: { canonical: `/article/${a.slug}` },
    openGraph: { title: a.title, description: a.short_summary ?? undefined, images: a.thumbnail_url ? [a.thumbnail_url] : [] },
  };
}

export default async function ArticleDetail({ params }: { params: { slug: string } }) {
  const a = await getArticleBySlug(params.slug);
  if (!a) notFound();

  const [related, sameSource, tagRows] = await Promise.all([
    getRelatedArticles(a, 6),
    getSameSourceArticles(a, 6),
    (async () => {
      const supabase = createSupabaseServer();
      const { data } = await supabase
        .from("article_tags")
        .select("tags(slug,name,kind)")
        .eq("article_id", a.id);
      return (data ?? []).map((r: any) => r.tags).filter(Boolean);
    })(),
  ]);

  // Editorial guide that matches this article's category — internal-link CTA
  const matchingGuides = a.category_slug ? getGuidesForCategory(a.category_slug) : [];
  const featuredGuide = matchingGuides[0];

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-screen-xl px-4 pb-8 pt-6 lg:px-8">
        <nav aria-label="パンくず" className="mb-5 flex items-center gap-2 text-xs text-ink-muted">
          <Link href="/" className="shrink-0 hover:text-ink">トップ</Link>
          <span>/</span>
          {a.category_slug ? (
            <>
              <Link href={`/category/${a.category_slug}`} className="shrink-0 hover:text-ink">{a.category_name}</Link>
              <span>/</span>
            </>
          ) : null}
          <span className="truncate">{a.title}</span>
        </nav>

        <article className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              {a.is_featured ? <Badge tone="pop">注目</Badge> : null}
              {a.category_slug ? (
                <Link href={`/category/${a.category_slug}`} className="font-bold text-accent hover:underline">{a.category_name}</Link>
              ) : null}
              <span className="text-ink-muted">{a.source_name}</span>
              <time className="text-ink-muted" dateTime={a.published_at ?? undefined}>{timeAgo(a.published_at)}</time>
            </div>
            <h1 className="text-2xl font-bold leading-snug tracking-tightish md:text-3xl md:leading-snug">{a.title}</h1>

            {a.thumbnail_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={a.thumbnail_url} alt={a.title} className="mt-6 max-h-[70vh] w-full rounded-xl bg-bg-soft object-contain" />
            ) : null}

            <p className="mt-6 text-base leading-loose text-ink-soft md:text-lg md:leading-loose">{a.short_summary || "この記事の要約はまだありません。"}</p>

            {a.editorial_note ? (
              <div className="mt-6 rounded-lg bg-bg-soft p-5">
                <div className="mb-1 text-sm font-bold">編集部コメント</div>
                <p className="text-sm leading-relaxed text-ink-soft">{a.editorial_note}</p>
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-bg transition-colors hover:bg-accent"
              >
                {a.source_name}で原文を読む <ArrowUpRight size={16} />
              </a>
              {a.source_slug ? (
                <Link href={`/source/${a.source_slug}`} className="text-sm text-ink-soft hover:text-accent hover:underline">
                  {a.source_name}の他の記事
                </Link>
              ) : null}
            </div>

            {tagRows.length > 0 && (
              <div className="mt-8">
                <div className="mb-2 text-sm font-bold">タグ</div>
                <div className="flex flex-wrap gap-2">
                  {tagRows.map((t: any) => (
                    <Link key={t.slug} href={`/tag/${t.slug}`}>
                      <Pill className="hover:bg-bg-elev hover:text-ink">#{t.name}</Pill>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <Hr className="my-8" />

            <p className="text-xs text-ink-muted">
              このページには要約とリンクのみを掲載しています。記事の権利は {a.source_name} に帰属します。
            </p>
          </div>

          <aside className="space-y-12">
            {featuredGuide ? (
              <Link
                href={`/guide/${featuredGuide.frontmatter.slug}`}
                className="group block rounded-lg bg-bg-soft p-5 transition-colors hover:bg-bg-elev"
              >
                <div className="mb-1 text-xs font-bold text-accent">選び方ガイド</div>
                <div className="text-base font-bold leading-snug text-ink group-hover:text-accent line-clamp-3">
                  {featuredGuide.frontmatter.title}
                </div>
                <p className="mt-2 text-xs text-ink-muted line-clamp-3">{featuredGuide.frontmatter.description}</p>
              </Link>
            ) : null}

            <div>
              <SectionHeader title="同じカテゴリの記事" />
              <div className="divide-y divide-ink-line">
                {related.length === 0 ? (
                  <p className="py-3 text-sm text-ink-muted">関連記事はまだありません。</p>
                ) : related.map((r) => <ArticleCard key={r.id} a={r} kind="compact" />)}
              </div>
            </div>
            <div>
              <SectionHeader tag="SOURCE" title={`${a.source_name || "この掲載元"}の他の記事`} />
              <div className="divide-y divide-ink-line">
                {sameSource.length === 0 ? (
                  <p className="py-3 text-sm text-ink-muted">この掲載元の他の記事はまだありません。</p>
                ) : sameSource.map((r) => <ArticleCard key={r.id} a={r} kind="compact" />)}
              </div>
            </div>
          </aside>
        </article>
      </main>
      <Footer />
    </>
  );
}
