import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ArticleCard, Meta, Thumb } from "@/components/article-card";
import { CompactList, Feed } from "@/components/feed";
import { SectionHeader } from "@/components/ui/primitives";
import {
  getCategories, getFeaturedArticles, getLatestArticles, getTopArticles, getByCategory,
} from "@/lib/queries";
import { getAllGuides } from "@/lib/guides";
import type { ArticleCard as A } from "@/lib/types";

export const revalidate = 60;

function todayLabel() {
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo", month: "long", day: "numeric", weekday: "short",
  }).format(new Date());
}

export default async function HomePage() {
  const [cats, featured, top, latest] = await Promise.all([
    getCategories(),
    getFeaturedArticles(5),
    getTopArticles(18),
    getLatestArticles(12),
  ]);

  const [phones, charging, appliances, wearables, ebikes, smarthome, robotics, tech, other] = await Promise.all([
    getByCategory("smartphones", { limit: 6 }),
    getByCategory("charging",    { limit: 6 }),
    getByCategory("appliances",  { limit: 6 }),
    getByCategory("wearables",   { limit: 6 }),
    getByCategory("ebikes",      { limit: 6 }),
    getByCategory("smarthome",   { limit: 4 }),
    getByCategory("robotics",    { limit: 4 }),
    getByCategory("tech",        { limit: 4 }),
    getByCategory("other",       { limit: 6 }),
  ]);

  // Featured (manual/auto pinned) first, then the top-scored set, deduped by id.
  const pickPool = [
    ...featured,
    ...top.filter((t) => !featured.some((f) => f.id === t.id)),
  ];
  const lead = pickPool[0];
  const subPicks = pickPool.slice(1, 9);

  const latestGuide = getAllGuides()[0];
  const side = [
    { title: "スマートホーム", slug: "smarthome", items: smarthome },
    { title: "ロボティクス",   slug: "robotics",  items: robotics },
    { title: "技術・素材",     slug: "tech",      items: tech },
  ].filter((s) => s.items.length > 0);

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-screen-xl px-4 pb-8 pt-6 lg:px-8">
        {/* Today's picks: one lead story, then eight more */}
        <section className="mb-14">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h1 className="flex flex-wrap items-baseline gap-x-3 text-xl font-bold tracking-tightish sm:text-2xl">
              今日のピックアップ
              <span className="whitespace-nowrap text-sm font-normal text-ink-muted">{todayLabel()}</span>
            </h1>
            <More href="/featured" />
          </div>

          {lead ? (
            <>
              <LeadStory a={lead} />
              {subPicks.length > 0 && (
                <div className="mt-8">
                  <Feed items={subPicks} columns={4} sticker={false} />
                </div>
              )}
            </>
          ) : (
            <div className="rounded-lg bg-bg-soft p-12 text-center text-ink-muted">
              まだ記事がありません。次の更新までお待ちください。
            </div>
          )}
        </section>

        {latestGuide && (
          <Link
            href={`/guide/${latestGuide.frontmatter.slug}`}
            className="group mb-14 flex items-center gap-4 rounded-lg bg-bg-soft px-5 py-4 transition-colors hover:bg-bg-elev"
          >
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-accent">選び方ガイド</div>
              <div className="mt-0.5 font-bold leading-snug line-clamp-2">{latestGuide.frontmatter.title}</div>
            </div>
            <ChevronRight size={20} className="shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        )}

        <CategoryStrip title="スマートフォン"     slug="smartphones" items={phones} />
        <CategoryStrip title="スマホ周辺機器"      slug="charging"    items={charging} />
        <CategoryStrip title="家電"               slug="appliances"  items={appliances} />
        <CategoryStrip title="ウェアラブル"        slug="wearables"   items={wearables} />
        <CategoryStrip title="e-bike・モビリティ"  slug="ebikes"      items={ebikes} />
        <CategoryStrip title="その他ガジェット"    slug="other"       items={other} />

        {/* Newest across all sources, as a dense list */}
        <section className="mb-14">
          <SectionHeader title="新着記事" accessory={<More href="/latest" label="すべて見る" />} />
          <div className="grid gap-x-8 md:grid-cols-2">
            <CompactList items={latest.slice(0, Math.ceil(latest.length / 2))} />
            <CompactList items={latest.slice(Math.ceil(latest.length / 2))} />
          </div>
        </section>

        {side.length > 0 && (
          <section className="mb-14 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {side.map((s) => (
              <div key={s.slug}>
                <SectionHeader title={s.title} accessory={<More href={`/category/${s.slug}`} />} />
                <CompactList items={s.items} />
              </div>
            ))}
          </section>
        )}

        <section>
          <SectionHeader title="カテゴリから探す" />
          <ul className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/category/${c.slug}`}
                  className="inline-block rounded-full bg-bg-soft px-4 py-2 text-sm text-ink-soft transition-colors hover:bg-bg-elev hover:text-ink"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}

function More({ href, label = "もっと見る" }: { href: string; label?: string }) {
  return (
    <Link href={href} className="inline-flex shrink-0 items-center text-sm text-ink-soft hover:text-accent">
      {label}
      <ChevronRight size={16} aria-hidden />
    </Link>
  );
}

function CategoryStrip({ title, slug, items }: { title: string; slug: string; items: A[] }) {
  if (!items.length) return null;
  return (
    <section className="mb-14">
      <SectionHeader title={title} accessory={<More href={`/category/${slug}`} />} />
      <Feed items={items} columns={3} />
    </section>
  );
}

/** The day's lead story: large 16:9 image beside the headline, stacked on phones. */
function LeadStory({ a }: { a: A }) {
  const href = `/article/${a.slug}`;
  return (
    <article className="group grid gap-4 md:grid-cols-5 md:gap-8">
      <Link href={href} className="block md:col-span-3" tabIndex={-1} aria-hidden>
        <Thumb url={a.thumbnail_url} alt="" eager className="sm:rounded-xl" />
      </Link>
      <div className="flex flex-col md:col-span-2 md:py-1">
        {a.category_slug ? (
          <Link href={`/category/${a.category_slug}`} className="mb-2 self-start text-sm font-bold text-accent hover:underline">
            {a.category_name}
          </Link>
        ) : null}
        <Link href={href} className="block">
          <h2 className="text-2xl font-bold leading-snug tracking-tightish line-clamp-4 group-hover:text-accent lg:text-3xl lg:leading-snug">
            {a.title}
          </h2>
        </Link>
        {a.short_summary ? (
          <p className="mt-3 text-sm leading-relaxed text-ink-soft line-clamp-3 lg:text-base lg:leading-relaxed">{a.short_summary}</p>
        ) : null}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 md:mt-auto md:pt-4">
          <Meta a={a} />
          <a
            href={a.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-ink px-4 py-2 text-sm font-bold text-bg transition-colors hover:bg-accent"
          >
            原文を読む <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}
