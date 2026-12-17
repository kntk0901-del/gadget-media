import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-screen-md px-4 py-20 text-center">
        <h1 className="text-3xl font-bold tracking-tightish">ページが見つかりません</h1>
        <p className="mt-3 text-ink-muted">お探しのページは存在しないか、削除された可能性があります。</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-bold text-bg hover:bg-accent">
          トップへ戻る
        </Link>
      </main>
      <Footer />
    </>
  );
}
