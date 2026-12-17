import { ArticleCard } from "./article-card";
import type { ArticleCard as A } from "@/lib/types";
import { Empty } from "./ui/primitives";

/** Card grid. Two columns even on phones so a screen shows several stories at once. */
export function Feed({ items, columns = 3, sticker = true }: { items: A[]; columns?: 2 | 3 | 4; sticker?: boolean }) {
  if (!items?.length) return <Empty>表示できる記事がありません。</Empty>;
  const grid = {
    2: "grid-cols-2",
    3: "grid-cols-2 md:grid-cols-3",
    4: "grid-cols-2 md:grid-cols-3 xl:grid-cols-4",
  }[columns];
  return (
    <div className={`grid ${grid} gap-x-4 gap-y-8 sm:gap-x-6`}>
      {items.map((a) => <ArticleCard key={a.id} a={a} sticker={sticker} />)}
    </div>
  );
}

export function CompactList({ items }: { items: A[] }) {
  if (!items?.length) return <Empty>記事がありません。</Empty>;
  return (
    <div className="divide-y divide-ink-line">
      {items.map((a) => <ArticleCard key={a.id} a={a} kind="compact" />)}
    </div>
  );
}
