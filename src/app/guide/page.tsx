import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { PageHeader, Pill } from "@/components/ui/primitives";
import { getAllGuides } from "@/lib/guides";

export const revalidate = 3600;

export const metadata = {
  title: "スマホ選び・ガジェット選び方ガイド",
  description: "編集部による比較・選び方ガイド。ハイエンドスマホ、充電器、ウェアラブルなど、買う前に読みたい長文レビュー。",
  alternates: { canonical: "/guide" },
};

export default function GuideIndex() {
  const guides = getAllGuides();
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-screen-xl px-4 pb-8 pt-8 lg:px-8">
        <PageHeader title="選び方ガイド" lead="買う前の比較検討に役立つ、編集部の長文ガイドです。" />

        {guides.length === 0 ? (
          <div className="rounded-lg bg-bg-soft p-12 text-center text-ink-muted">
            まだガイドはありません。
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <Link
                key={g.frontmatter.slug}
                href={`/guide/${g.frontmatter.slug}`}
                className="group flex flex-col gap-3 rounded-lg bg-bg-soft p-6 transition-colors hover:bg-bg-elev"
              >
                <div className="text-xs text-ink-muted">{g.frontmatter.publishedAt}</div>
                <h2 className="text-xl font-bold leading-snug tracking-tightish text-ink group-hover:text-accent line-clamp-3">
                  {g.frontmatter.title}
                </h2>
                <p className="text-sm text-ink-soft leading-relaxed line-clamp-3">{g.frontmatter.description}</p>
                {g.frontmatter.tags && g.frontmatter.tags.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-1 pt-3 border-t border-ink-line">
                    {g.frontmatter.tags.slice(0, 5).map((t) => (
                      <Pill key={t} className="bg-bg">{t}</Pill>
                    ))}
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
