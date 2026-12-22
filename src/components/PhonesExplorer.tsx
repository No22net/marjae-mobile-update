"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Battery, Camera, ScanSearch, Search, Star } from "lucide-react";
import type { Phone } from "@/lib/data";
import { cn, formatToman, toFa } from "@/lib/utils";

type Brand = { slug: string; fa: string };

const categories = [
  { key: "all", label: "همه محصولات" },
  { key: "phone", label: "گوشی موبایل" },
  { key: "tablet", label: "تبلت" },
  { key: "watch", label: "ساعت هوشمند" },
];

const sorts = [
  { key: "popular", label: "محبوب‌ترین" },
  { key: "newest", label: "جدیدترین" },
  { key: "cheap", label: "ارزان‌ترین" },
  { key: "expensive", label: "گران‌ترین" },
  { key: "rating", label: "بیشترین امتیاز" },
];

export function PhonesExplorer({ phones, brands }: { phones: Phone[]; brands: Brand[] }) {
  const searchParams = useSearchParams();
  const initialBrand = searchParams.get("brand") ?? "all";
  const initialCategory = searchParams.get("category") ?? "all";

  const [brand, setBrand] = useState(brands.some((b) => b.slug === initialBrand) ? initialBrand : "all");
  const [category, setCategory] = useState(
    categories.some((c) => c.key === initialCategory) ? initialCategory : "all"
  );
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("popular");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    const list = phones.filter((p) => {
      const okBrand = brand === "all" || p.brand === brand;
      const okCat = category === "all" || p.category === category;
      const okQ = !query || p.name.toLowerCase().includes(query) || p.faName.includes(query) || p.brandFa.includes(query);
      return okBrand && okCat && okQ;
    });
    return [...list].sort((a, b) => {
      if (sort === "cheap") return a.price - b.price;
      if (sort === "expensive") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "newest") return b.released.localeCompare(a.released);
      return b.views - a.views;
    });
  }, [phones, brand, category, q, sort]);

  return (
    <div>
      {/* filters */}
      <div className="mb-8 rounded-3xl border border-ink/[0.07] bg-white p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
            {categories.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setCategory(c.key)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2.5 text-[13px] font-bold transition-colors",
                  category === c.key ? "bg-ink text-lime" : "bg-paper text-ink/65 hover:text-ink"
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative sm:w-64">
              <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="نام محصول را بنویسید…"
                aria-label="جستجوی محصول"
                className="h-11 w-full rounded-full border border-ink/10 bg-paper pr-10 pl-4 text-[13px] outline-none transition-colors focus:border-ink focus:bg-white"
              />
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="ترتیب نمایش"
              className="h-11 rounded-full border border-ink/10 bg-paper px-4 text-[13px] font-semibold outline-none focus:border-ink"
            >
              {sorts.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-ink/5 pt-4">
          <button
            type="button"
            onClick={() => setBrand("all")}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors",
              brand === "all" ? "bg-violet text-white" : "border border-ink/10 text-ink/60 hover:border-ink"
            )}
          >
            همه برندها
          </button>
          {brands.map((b) => (
            <button
              key={b.slug}
              type="button"
              onClick={() => setBrand(b.slug)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors",
                brand === b.slug ? "bg-violet text-white" : "border border-ink/10 text-ink/60 hover:border-ink"
              )}
            >
              {b.fa}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-5 text-xs text-ink/45">
        نمایش <span className="num font-bold text-ink">{toFa(filtered.length)}</span> محصول
      </p>

      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <article key={p.slug} className="card-hover group flex flex-col overflow-hidden rounded-3xl border border-ink/[0.07] bg-white">
              <Link href={`/phones/${p.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-gradient-to-br from-violet-soft via-paper to-paper">
                <Image
                  src={p.image}
                  alt={p.name}
                  width={180}
                  height={220}
                  className="absolute inset-0 m-auto h-[82%] w-auto object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                />
                {p.badge && (
                  <span className="absolute right-3 top-3 rounded-full bg-ink px-3 py-1 text-[10.5px] font-bold text-lime">
                    {p.badge}
                  </span>
                )}
                <span className="num absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-ink">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  {toFa(p.rating.toFixed(1))}
                </span>
              </Link>
              <div className="flex flex-1 flex-col p-4">
                <span className="text-[11px] font-semibold text-violet">{p.brandFa}</span>
                <h3 className="mt-1 text-[15px] font-extrabold leading-7 text-ink">
                  <Link href={`/phones/${p.slug}`} className="transition-colors group-hover:text-violet">
                    {p.faName}
                  </Link>
                </h3>
                <p className="mt-0.5 text-[11px] text-ink/40" dir="ltr">
                  {p.name}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 text-[10.5px] font-semibold text-ink/55">
                  <span className="inline-flex items-center gap-1 rounded-full bg-paper px-2 py-1">
                    <ScanSearch className="h-3 w-3" />
                    {p.specs.size}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-paper px-2 py-1">
                    <Camera className="h-3 w-3" />
                    {p.specs.camera.split("+")[0].trim()}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-paper px-2 py-1">
                    <Battery className="h-3 w-3" />
                    {p.specs.battery}
                  </span>
                </div>
                <div className="mt-auto flex items-end justify-between gap-2 pt-4">
                  <div>
                    <span className="block text-[10.5px] text-ink/40">قیمت از</span>
                    <span className="num block text-[14.5px] font-black text-ink">{formatToman(p.price)}</span>
                  </div>
                  <Link
                    href={`/phones/${p.slug}`}
                    className="grid h-10 w-10 place-items-center rounded-full bg-ink text-lime transition-colors group-hover:bg-violet group-hover:text-white"
                    aria-label={`مشخصات ${p.faName}`}
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-ink/15 bg-white/60 px-6 py-16 text-center">
          <p className="text-lg font-extrabold">محصولی پیدا نشد</p>
          <p className="mt-2 text-sm text-ink/50">فیلترها را تغییر دهید یا نام دیگری را جستجو کنید.</p>
          <button
            type="button"
            onClick={() => {
              setBrand("all");
              setCategory("all");
              setQ("");
            }}
            className="mt-5 rounded-full bg-ink px-5 py-2.5 text-[13px] font-bold text-lime"
          >
            حذف همه فیلترها
          </button>
        </div>
      )}
    </div>
  );
}
