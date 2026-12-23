"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { news, phones } from "@/lib/data";
import { cn, formatToman } from "@/lib/utils";

type Props = {
  autoFocus?: boolean;
  dark?: boolean;
  onClose?: () => void;
};

export function SearchBox({ autoFocus, dark, onClose }: Props) {
  const [q, setQ] = useState("");
  const query = q.trim();

  const results = useMemo(() => {
    if (query.length < 2) return { phones: [], news: [] };
    const lower = query.toLowerCase();
    return {
      phones: phones
        .filter((p) => p.name.toLowerCase().includes(lower) || p.faName.includes(query) || p.brandFa.includes(query))
        .slice(0, 4),
      news: news.filter((n) => n.title.includes(query) || n.excerpt.includes(query)).slice(0, 3),
    };
  }, [query]);

  const hasResults = results.phones.length + results.news.length > 0;

  return (
    <div className="relative">
      <div className="relative">
        <Search
          className={cn(
            "pointer-events-none absolute right-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2",
            dark ? "text-white/40" : "text-ink/40"
          )}
        />
        <input
          autoFocus={autoFocus}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          type="search"
          placeholder="نام گوشی یا خبر را جستجو کنید…"
          aria-label="جستجو"
          className={cn(
            "h-12 w-full rounded-2xl pr-11 pl-4 text-sm outline-none transition-colors",
            dark
              ? "border border-white/10 bg-white/5 text-white placeholder:text-white/35 focus:border-accent-300/60"
              : "border border-ink/10 bg-white text-ink placeholder:text-ink/35 focus:border-ink"
          )}
        />
      </div>

      {query.length >= 2 && (
        <div
          className={cn(
            "mt-2 overflow-hidden rounded-2xl border shadow-xl",
            dark ? "border-white/10 bg-ink-800" : "border-ink/10 bg-white"
          )}
        >
          {!hasResults && (
            <p className={cn("px-4 py-4 text-sm", dark ? "text-white/50" : "text-ink/50")}>
              نتیجه‌ای برای «{query}» پیدا نشد.
            </p>
          )}
          {results.phones.map((p) => (
            <Link
              key={p.slug}
              href={`/phones/${p.slug}`}
              onClick={onClose}
              className={cn(
                "flex items-center justify-between gap-3 px-4 py-3 text-sm transition-colors",
                dark ? "hover:bg-white/5" : "hover:bg-paper"
              )}
            >
              <span className={cn("font-bold", dark ? "text-white" : "text-ink")}>
                {p.faName} <span className="text-meta font-medium opacity-50">{p.name}</span>
              </span>
              <span className={cn("num shrink-0 text-meta", dark ? "text-accent-300" : "text-accent-600")}>
                {formatToman(p.price)}
              </span>
            </Link>
          ))}
          {results.news.map((n) => (
            <Link
              key={n.slug}
              href={`/news/${n.slug}`}
              onClick={onClose}
              className={cn(
                "block border-t px-4 py-3 text-sm font-semibold transition-colors",
                dark ? "border-white/5 text-white/80 hover:bg-white/5" : "border-ink/5 text-ink/80 hover:bg-paper"
              )}
            >
              {n.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
