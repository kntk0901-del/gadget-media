import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Feed } from "@/components/feed";
import { PageHeader, SectionHeader } from "@/components/ui/primitives";
import { getBySource } from "@/lib/queries";
import { createSupabaseServer } from "@/lib/supabase/server";

export const revalidate = 600;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  return { title: `${params.slug} の記事`, alternates: { canonical: `/source/${params.slug}` } };
}

export default async function SourcePage({ params }: { params: { slug: string } }) {
  const supabase = createSupabaseServer();
  const { data: source } = await supabase.from("sources").select("*").eq("slug", params.slug).maybeSingle();
  if (!source) notFound();
  const items = await getBySource(params.slug, 60);

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-screen-xl px-4 pb-8 pt-8 lg:px-8">
        <PageHeader
          title={source.name}
          lead={source.homepage_url ? (
            <a className="text-accent hover:underline" target="_blank" rel="noopener noreferrer" href={source.homepage_url}>
              {source.homepage_url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </a>
          ) : undefined}
        />
        <SectionHeader tag={params.slug.toUpperCase()} title="掲載記事" accessory={`${items.length}件`} />
        <Feed items={items} columns={3} />
      </main>
      <Footer />
    </>
  );
}
