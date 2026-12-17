import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ArticleCard as ArticleCardType } from "@/lib/types";
import { timeAgo } from "@/lib/utils";
import { Badge } from "./ui/primitives";

/**
 * Thumbnail in a fixed 16:9 frame. Source images are almost always OGP
 * banners (1.78–1.91:1), so this ratio shows them nearly uncropped at any
 * card width — the frame scales with the column instead of having a fixed height.
 */
export function Thumb({ url, alt, featured = false, eager = false, className = "" }: { url: string | null; alt: string; featured?: boolean; eager?: boolean; className?: string }) {
  return (
    <div className={`relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-bg-soft ${className}`}>
      {url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-xs text-ink-muted">画像なし</div>
      )}
      {featured ? <Badge tone="pop" className="absolute left-2 top-2 shadow-sm">注目</Badge> : null}
    </div>
  );
}

export function Meta({ a, className = "" }: { a: ArticleCardType; className?: string }) {
  return (
    <div className={`flex min-w-0 items-center gap-x-2 text-xs text-ink-muted ${className}`}>
      {a.source_slug ? (
        <Link href={`/source/${a.source_slug}`} className="truncate hover:text-ink hover:underline">{a.source_name}</Link>
      ) : null}
      <time className="shrink-0" dateTime={a.published_at ?? undefined}>{timeAgo(a.published_at)}</time>
    </div>
  );
}

export function ArticleCard({ a, kind = "default", sticker = true }: { a: ArticleCardType; kind?: "default" | "wide" | "compact"; sticker?: boolean }) {
  const href = `/article/${a.slug}`;

  if (kind === "compact") {
    return (
      <article className="group flex gap-3 py-3">
        <Link href={href} className="block w-28 shrink-0 sm:w-32" tabIndex={-1} aria-hidden>
          <Thumb url={a.thumbnail_url} alt="" className="rounded-md" />
        </Link>
        <div className="min-w-0 flex-1">
          <Link href={href} className="block text-sm font-bold leading-snug text-ink line-clamp-3 group-hover:text-accent">{a.title}</Link>
          <Meta a={a} className="mt-1.5" />
        </div>
      </article>
    );
  }

  return (
    <article className="group flex min-w-0 flex-col">
      <Link href={href} className="block" tabIndex={-1} aria-hidden>
        <Thumb url={a.thumbnail_url} alt="" featured={sticker && a.is_featured} />
      </Link>
      <div className="flex flex-1 flex-col pt-3">
        {a.category_slug ? (
          <Link href={`/category/${a.category_slug}`} className="mb-1 self-start text-xs font-bold text-accent hover:underline">
            {a.category_name}
          </Link>
        ) : null}
        <Link href={href} className="block">
          <h3 className={`font-bold leading-snug tracking-tightish text-ink line-clamp-3 group-hover:text-accent ${kind === "wide" ? "text-xl" : "text-sm sm:text-base"}`}>
            {a.title}
          </h3>
        </Link>
        {a.short_summary ? (
          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted line-clamp-2 max-sm:hidden">{a.short_summary}</p>
        ) : null}
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <Meta a={a} />
          <a
            href={a.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${a.source_name ?? "掲載元"}で原文を開く`}
            title="原文を開く"
            className="-mr-1 shrink-0 rounded-full p-1 text-ink-muted hover:bg-bg-soft hover:text-accent"
          >
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </article>
  );
}
