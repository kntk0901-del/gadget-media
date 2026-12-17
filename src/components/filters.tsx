"use client";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useTransition } from "react";

const SORTS = [
  { value: "score", label: "注目順" },
  { value: "fresh", label: "新着" },
];

export function FeedFilters({ categories }: { categories: { slug: string; name: string }[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const pathname = usePathname();
  const [pending, start] = useTransition();

  const currentCat = params.get("cat") || "";
  const currentSort = params.get("sort") || "score";
  const currentTag = params.get("tag") || "";

  function update(k: string, v: string) {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v); else next.delete(k);
    start(() => router.push(`${pathname}?${next.toString()}`, { scroll: false }));
  }

  return (
    <div className={`flex flex-wrap items-center gap-3 ${pending ? "opacity-70" : ""}`}>
      <div className="flex items-center gap-1 rounded-full bg-bg-soft p-1">
        {SORTS.map((s) => (
          <button
            key={s.value}
            onClick={() => update("sort", s.value)}
            className={`rounded-full px-4 py-1.5 text-sm ${currentSort === s.value ? "bg-ink font-bold text-bg" : "text-ink-soft hover:text-ink"}`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <select
        value={currentCat}
        onChange={(e) => update("cat", e.target.value)}
        aria-label="カテゴリ" className="rounded-full bg-bg-soft px-4 py-2 text-sm"
      >
        <option value="">全カテゴリ</option>
        {categories.map((c) => (<option key={c.slug} value={c.slug}>{c.name}</option>))}
      </select>

      <input
        defaultValue={currentTag}
        onKeyDown={(e) => { if (e.key === "Enter") update("tag", (e.target as HTMLInputElement).value); }}
        aria-label="タグで絞り込み" placeholder="タグで絞り込み"
        className="w-40 rounded-full bg-bg-soft px-4 py-2 text-sm placeholder:text-ink-muted focus:bg-bg focus:outline focus:outline-2 focus:outline-accent"
      />
    </div>
  );
}
