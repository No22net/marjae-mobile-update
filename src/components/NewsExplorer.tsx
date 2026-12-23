"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { NewsArticle } from "@/lib/data";
import { NewsCard } from "./ui";
import { cn, toFa } from "@/lib/utils";

export function NewsExplorer({ articles, categories }: { articles: NewsArticle[]; categories: string[] }) {
  const [cat, setCat] = useState("همه");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim();
    return articles.filter((a) => {
      const okCat = cat === "همه" || a.category === cat;
      const okQ = !query || a.title.includes(query) || a.excerpt.includes(query) || a.tags.some((t) => t.includes(query));
      return okCat && okQ;
    });
  }, [articles, cat, q]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2.5 text-small font-bold transition-colors",
                cat === c ? "bg-ink text-accent-300" : "border border-ink/10 bg-white text-ink/65 hover:border-ink hover:text-ink"
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="جستجو در اخبار…"
            aria-label="جستجو در اخبار"
            className="h-11 w-full rounded-full border border-ink/10 bg-white pr-10 pl-9 text-small outline-none transition-colors focus:border-ink"
          />
          {q && (
            <button
              type="button"
              onClick={() => setQ("")}
              aria-label="پاک کردن جستجو"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40 hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <p className="mb-5 text-meta text-ink/45">
        نمایش <span className="num font-bold text-ink">{toFa(filtered.length)}</span> خبر
      </p>

      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <NewsCard key={a.id} article={a} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-ink/15 bg-white/60 px-6 py-16 text-center">
          <p className="text-lg font-extrabold">خبری پیدا نشد</p>
          <p className="mt-2 text-sm text-ink/50">عبارت جستجو یا دسته‌بندی دیگری را امتحان کنید.</p>
          <button
            type="button"
            onClick={() => {
              setCat("همه");
              setQ("");
            }}
            className="mt-5 rounded-full bg-ink px-5 py-2.5 text-small font-bold text-accent-300"
          >
            نمایش همه اخبار
          </button>
        </div>
      )}
    </div>
  );
}
