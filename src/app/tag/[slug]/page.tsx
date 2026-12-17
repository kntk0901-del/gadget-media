import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Feed } from "@/components/feed";
import { PageHeader, SectionHeader } from "@/components/ui/primitives";
import { getByTag } from "@/lib/queries";
import { createSupabaseServer } from "@/lib/supabase/server";

export const revalidate = 600;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  return { title: `#${params.slug} の記事`, alternates: { canonical: `/tag/${params.slug}` } };
}

export default async function TagPage({ params }: { params: { slug: string } }) {
  const supabase = createSupabaseServer();
  const { data: tag } = await supabase.from("tags").select("*").eq("slug", params.slug).maybeSingle();
  if (!tag) notFound();
  const items = await getByTag(params.slug, 60);

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-screen-xl px-4 pb-8 pt-8 lg:px-8">
        <PageHeader title={`#${tag.name}`} />
        <SectionHeader tag={params.slug.toUpperCase()} title="新着順" accessory={`${items.length}件`} />
        <Feed items={items} columns={3} />
      </main>
      <Footer />
    </>
  );
}
