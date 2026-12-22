"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, MapPin, Search, Star, Store } from "lucide-react";
import type { Shop } from "@/lib/data";
import { cn, toFa } from "@/lib/utils";

export function ShopsExplorer({ shops, provinces }: { shops: Shop[]; provinces: string[] }) {
  const [province, setProvince] = useState("همه");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim();
    return shops.filter((s) => {
      const okP = province === "همه" || s.province === province;
      const okQ = !query || s.name.includes(query) || s.address.includes(query) || s.tags.some((t) => t.includes(query));
      return okP && okQ;
    });
  }, [shops, province, q]);

  return (
    <div>
      <div className="mb-6 rounded-3xl border border-ink/[0.07] bg-white p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="جستجو در نام، آدرس یا توضیحات فروشگاه…"
            aria-label="جستجوی فروشگاه"
            className="h-12 w-full rounded-2xl border border-ink/10 bg-paper pr-10 pl-4 text-[13px] outline-none focus:border-ink focus:bg-white"
          />
        </div>
        <div className="no-scrollbar -mx-1 mt-4 flex gap-2 overflow-x-auto px-1">
          {provinces.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setProvince(p)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-[12.5px] font-bold transition-colors",
                province === p ? "bg-ink text-lime" : "bg-paper text-ink/60 hover:text-ink"
              )}
            >
              {p === "همه" ? "همه استان‌ها" : p}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-5 text-xs text-ink/45">
        نمایش <span className="num font-bold text-ink">{toFa(filtered.length)}</span> فروشگاه
      </p>

      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <article key={s.slug} className="card-hover group flex flex-col rounded-3xl border border-ink/[0.07] bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink text-xl font-black text-lime">
                    {s.name.replace("فروشگاه ", "").slice(0, 1)}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-extrabold leading-6 transition-colors group-hover:text-violet">
                      <Link href={`/shops/${s.slug}`}>{s.name}</Link>
                    </h3>
                    <p className="mt-1 flex items-center gap-2 text-[11px] text-ink/45">
                      <MapPin className="h-3 w-3" />
                      {s.province}
                      <span className="h-1 w-1 rounded-full bg-ink/20" />
                      <span className="num">{toFa(s.phones)} گوشی</span>
                    </p>
                  </div>
                </div>
                <span className="flex shrink-0 items-center gap-1 rounded-full bg-ink/5 px-2.5 py-1 text-[11px] font-bold">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  <span className="num">{toFa(s.rating.toFixed(1))}</span>
                </span>
              </div>

              <p className="mt-4 line-clamp-2 text-[12px] leading-6 text-ink/50">{s.description}</p>
              <p className="mt-3 flex items-start gap-1.5 text-[11.5px] leading-6 text-ink/50">
                <Store className="mt-1 h-3.5 w-3.5 shrink-0 text-ink/30" />
                {s.address}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {s.tags.slice(0, 2).map((t) => (
                  <span key={t} className="rounded-full bg-paper px-2.5 py-1 text-[10.5px] font-semibold text-ink/60">
                    {t}
                  </span>
                ))}
                {s.verified && (
                  <span className="rounded-full bg-lime px-2.5 py-1 text-[10.5px] font-bold text-ink">فروشگاه ویژه</span>
                )}
              </div>

              <Link
                href={`/shops/${s.slug}`}
                className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-2xl bg-paper py-3 text-[12.5px] font-bold transition-colors group-hover:bg-ink group-hover:text-lime"
              >
                مشاهده فروشگاه
                <ArrowLeft className="h-3.5 w-3.5" />
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-ink/15 bg-white/60 px-6 py-16 text-center">
          <p className="text-lg font-extrabold">فروشگاهی پیدا نشد</p>
          <p className="mt-2 text-sm text-ink/50">عبارت جستجو یا استان دیگری را انتخاب کنید.</p>
        </div>
      )}
    </div>
  );
}
