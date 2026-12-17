import Link from "next/link";
import { Search } from "lucide-react";
import { NavLinks } from "./nav-links";

const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "GADGET//WIRE";

const NAV = [
  { href: "/latest",               label: "新着" },
  { href: "/featured",             label: "ピックアップ" },
  { href: "/category/smartphones", label: "スマホ" },
  { href: "/category/charging",    label: "周辺機器" },
  { href: "/category/appliances",  label: "家電" },
  { href: "/category/wearables",   label: "ウェアラブル" },
  { href: "/category/ebikes",      label: "e-bike" },
  { href: "/category/other",       label: "その他" },
  { href: "/guide",                label: "選び方ガイド" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-line bg-bg/95 backdrop-blur">
      <div className="mx-auto max-w-screen-xl px-4 lg:px-8">
        <div className="flex items-center gap-4 pt-3">
          <Link href="/" className="shrink-0 text-xl font-bold leading-none tracking-tight">
            {SITE_NAME}
          </Link>
          <div className="flex-1" />
          <form action="/search" role="search" className="relative hidden sm:block">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" aria-hidden />
            <input
              name="q"
              aria-label="記事を検索"
              placeholder="製品名・ブランドで検索"
              className="w-56 rounded-full bg-bg-soft py-2 pl-9 pr-4 text-sm placeholder:text-ink-muted focus:bg-bg focus:outline focus:outline-2 focus:outline-accent lg:w-72"
            />
          </form>
          <Link href="/search" aria-label="検索" className="-mr-2 rounded-full p-2 text-ink-soft hover:bg-bg-soft sm:hidden">
            <Search size={20} />
          </Link>
        </div>
        <div className="-mx-3 mt-1">
          <NavLinks items={NAV} />
        </div>
      </div>
    </header>
  );
}
