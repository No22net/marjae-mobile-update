"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, BadgePlus, MapPin, Search, Smartphone } from "lucide-react";
import type { UsedPhone } from "@/lib/data";
import { cn, formatToman, toFa } from "@/lib/utils";

export function UsedPhonesExplorer({ items }: { items: UsedPhone[] }) {
  const [condition, setCondition] = useState("همه");
  const [brand, setBrand] = useState("همه");
  const [city, setCity] = useState("همه");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("newest");

  const brandList = useMemo(() => ["همه", ...Array.from(new Set(items.map((i) => i.brandFa)))], [items]);
  const cityList = useMemo(() => ["همه", ...Array.from(new Set(items.map((i) => i.city)))], [items]);

  const filtered = useMemo(() => {
    const query = q.trim();
    const list = items.filter((i) => {
      const okCond = condition === "همه" || i.condition === condition;
      const okBrand = brand === "همه" || i.brandFa === brand;
      const okCity = city === "همه" || i.city === city;
      const okQ = !query || i.title.toLowerCase().includes(query.toLowerCase()) || i.faModel.includes(query);
      return okCond && okBrand && okCity && okQ;
    });
    return [...list].sort((a, b) => {
      if (sort === "cheap") return (a.price ?? Infinity) - (b.price ?? Infinity);
      if (sort === "expensive") return (b.price ?? -1) - (a.price ?? -1);
      return b.id - a.id;
    });
  }, [items, condition, brand, city, q, sort]);

  return (
    <div>
      <div className="mb-6 rounded-3xl border border-ink/[0.07] bg-white p-5">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="نام گوشی را جستجو کنید…"
              aria-label="جستجوی گوشی"
              className="h-11 w-full rounded-2xl border border-ink/10 bg-paper pr-10 pl-4 text-small outline-none focus:border-ink focus:bg-white"
            />
          </div>
          <select value={brand} onChange={(e) => setBrand(e.target.value)} aria-label="برند" className="h-11 rounded-2xl border border-ink/10 bg-paper px-3 text-small font-semibold outline-none focus:border-ink">
            {brandList.map((b) => (
              <option key={b} value={b}>{b === "همه" ? "همه برندها" : b}</option>
            ))}
          </select>
          <select value={city} onChange={(e) => setCity(e.target.value)} aria-label="استان" className="h-11 rounded-2xl border border-ink/10 bg-paper px-3 text-small font-semibold outline-none focus:border-ink">
            {cityList.map((c) => (
              <option key={c} value={c}>{c === "همه" ? "همه شهرها" : c}</option>
            ))}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="ترتیب" className="h-11 rounded-2xl border border-ink/10 bg-paper px-3 text-small font-semibold outline-none focus:border-ink">
            <option value="newest">جدیدترین آگهی‌ها</option>
            <option value="cheap">ارزان‌ترین</option>
            <option value="expensive">گران‌ترین</option>
          </select>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-ink/5 pt-4">
          {["همه", "نو", "کارکرده"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCondition(c)}
              className={cn(
                "rounded-full px-4 py-2 text-small font-bold transition-colors",
                condition === c ? "bg-ink text-accent-300" : "bg-paper text-ink/60 hover:text-ink"
              )}
            >
              {c === "همه" ? "همه وضعیت‌ها" : c}
            </button>
          ))}
          <span className="mr-auto text-meta text-ink/45">
            <span className="num font-bold text-ink">{toFa(filtered.length)}</span> آگهی فعال
          </span>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((u) => (
            <article key={u.id} className="card-hover group flex flex-col overflow-hidden rounded-3xl border border-ink/[0.07] bg-white">
              <Link href={`/used-phones/${u.id}`} className="relative block aspect-[16/9] overflow-hidden bg-linear-to-br from-accent-soft via-paper to-paper">
                {u.image ? (
                  <Image src={u.image} alt={u.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-contain p-6 transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <span className="absolute inset-0 grid place-items-center">
                    <Smartphone className="h-16 w-16 text-ink/15" strokeWidth={1.4} />
                  </span>
                )}
                <span className="absolute right-3 top-3 flex gap-1.5">
                  <span className={cn("rounded-full px-3 py-1 text-cap font-bold", u.condition === "نو" ? "bg-emerald-600 text-white" : "bg-amber-500 text-white")}>
                    {u.condition}
                  </span>
                  <span className="rounded-full bg-ink/80 px-3 py-1 text-cap font-bold text-white">{u.brandFa}</span>
                </span>
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-body-lg font-extrabold leading-7 text-ink transition-colors group-hover:text-accent-600">
                  <Link href={`/used-phones/${u.id}`}>{u.title}</Link>
                </h3>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-cap text-ink/45">
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{u.city}</span>
                  <span className="h-1 w-1 rounded-full bg-ink/20" />
                  <span>به‌روزرسانی {u.updated}</span>
                  {u.storage && (<><span className="h-1 w-1 rounded-full bg-ink/20" /><span>{u.storage}</span></>)}
                </p>
                {u.note && <p className="mt-2.5 line-clamp-2 text-meta leading-6 text-ink/50">{u.note}</p>}
                <div className="mt-auto flex items-end justify-between gap-2 pt-4">
                  <div>
                    <span className="block text-cap text-ink/40">قیمت فروشنده</span>
                    <span className="num block text-body-lg font-black text-ink">
                      {u.price ? formatToman(u.price) : "توافقی"}
                    </span>
                  </div>
                  <Link
                    href={`/used-phones/${u.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-meta font-bold text-accent-300 transition-colors group-hover:bg-accent group-hover:text-white"
                  >
                    اطلاعات بیشتر
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-ink/15 bg-white/60 px-6 py-16 text-center">
          <p className="text-lg font-extrabold">آگهی‌ای پیدا نشد</p>
          <p className="mt-2 text-sm text-ink/50">فیلترها را تغییر دهید تا آگهی‌های بیشتری ببینید.</p>
        </div>
      )}

      <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl bg-linear-to-br from-brand to-brand-700 p-6 text-white sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-white">
            <BadgePlus className="h-5 w-5" />
          </span>
          <div>
            <p className="text-base font-black">گوشی خود را برای فروش ثبت کنید</p>
            <p className="mt-0.5 text-meta text-white/70">درج آگهی رایگان است و مستقیم با خریدار تماس می‌گیرید.</p>
          </div>
        </div>
        <Link href="/used-phones" className="shrink-0 rounded-full bg-white px-5 py-3 text-small font-black text-brand">
          درج آگهی رایگان
        </Link>
      </div>
    </div>
  );
}
