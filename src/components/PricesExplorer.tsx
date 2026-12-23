"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpDown, MapPin, Search, ShieldCheck, Store } from "lucide-react";
import type { Phone } from "@/lib/data";
import { cn, formatToman, toFa } from "@/lib/utils";

type Row = { phone: Phone; shop: string; shopSlug: string; price: number; warranty: string; city: string };

export function PricesExplorer({ phones, brands }: { phones: Phone[]; brands: { slug: string; fa: string }[] }) {
  const [brand, setBrand] = useState("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"asc" | "desc">("asc");

  const rows = useMemo<Row[]>(() => {
    const list: Row[] = phones.flatMap((p) => p.offers.map((o) => ({ phone: p, ...o })));
    const query = q.trim().toLowerCase();
    return list
      .filter((r) => (brand === "all" || r.phone.brand === brand))
      .filter((r) => !query || r.phone.name.toLowerCase().includes(query) || r.phone.faName.includes(query) || r.shop.includes(query))
      .sort((a, b) => (sort === "asc" ? a.price - b.price : b.price - a.price));
  }, [phones, brand, q, sort]);

  const cheapest = rows.length ? Math.min(...rows.map((r) => r.price)) : 0;

  return (
    <div>
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-3xl border border-ink/[0.07] bg-white p-5">
          <p className="text-meta text-ink/45">قیمت‌های ثبت‌شده در این صفحه</p>
          <p className="num mt-1 text-2xl font-black">{toFa(rows.length)}</p>
        </div>
        <div className="rounded-3xl bg-ink p-5 text-white">
          <p className="text-meta text-white/45">ارزان‌ترین قیمت امروز</p>
          <p className="num mt-1 text-xl font-black text-accent-300">{formatToman(cheapest)}</p>
        </div>
        <div className="rounded-3xl border border-brand-100 bg-accent-soft p-5">
          <p className="text-meta text-ink/60">فروشگاه‌های فعال در جدول</p>
          <p className="num mt-1 text-2xl font-black">{toFa(new Set(rows.map((r) => r.shop)).size)}</p>
        </div>
      </div>

      <div className="mb-6 flex flex-col gap-4 rounded-3xl border border-ink/[0.07] bg-white p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="جستجوی گوشی یا فروشگاه…"
              aria-label="جستجوی قیمت"
              className="h-11 w-full rounded-full border border-ink/10 bg-paper pr-10 pl-4 text-small outline-none transition-colors focus:border-ink focus:bg-white"
            />
          </div>
          <button
            type="button"
            onClick={() => setSort((s) => (s === "asc" ? "desc" : "asc"))}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ink/10 px-4 text-small font-bold transition-colors hover:border-ink hover:bg-ink hover:text-accent-300"
          >
            <ArrowUpDown className="h-4 w-4" />
            {sort === "asc" ? "ارزان‌ترین به گران‌ترین" : "گران‌ترین به ارزان‌ترین"}
          </button>
        </div>
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
          <button
            type="button"
            onClick={() => setBrand("all")}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-small font-bold transition-colors",
              brand === "all" ? "bg-ink text-accent-300" : "bg-paper text-ink/60 hover:text-ink"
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
                "shrink-0 rounded-full px-4 py-2 text-small font-bold transition-colors",
                brand === b.slug ? "bg-ink text-accent-300" : "bg-paper text-ink/60 hover:text-ink"
              )}
            >
              {b.fa}
            </button>
          ))}
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-ink/15 bg-white/60 px-6 py-16 text-center">
          <p className="text-lg font-extrabold">قیمتی برای نمایش نیست</p>
          <p className="mt-2 text-sm text-ink/50">فیلترها را تغییر دهید.</p>
        </div>
      ) : (
        <>
          {/* desktop table */}
          <div className="hidden overflow-hidden rounded-3xl border border-ink/[0.07] bg-white md:block">
            <table className="w-full text-right">
              <thead>
                <tr className="border-b border-ink/[0.07] bg-paper text-meta text-ink/50">
                  <th className="px-5 py-4 font-semibold">گوشی</th>
                  <th className="px-4 py-4 font-semibold">قیمت (تومان)</th>
                  <th className="px-4 py-4 font-semibold">فروشگاه</th>
                  <th className="px-4 py-4 font-semibold">گارانتی</th>
                  <th className="px-4 py-4 font-semibold">شهر</th>
                  <th className="px-4 py-4 font-semibold">جزئیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/5">
                {rows.map((r, i) => (
                  <tr key={`${r.phone.slug}-${r.shop}-${i}`} className="transition-colors hover:bg-paper/60">
                    <td className="px-5 py-4">
                      <Link href={`/phones/${r.phone.slug}`} className="group flex items-center gap-3">
                        <span className="grid h-14 w-12 shrink-0 place-items-center rounded-xl bg-paper p-1">
                          <Image src={r.phone.image} alt={r.phone.name} width={44} height={54} className="h-full w-full object-contain" />
                        </span>
                        <span>
                          <span className="block text-small font-extrabold transition-colors group-hover:text-accent-600">
                            {r.phone.faName}
                          </span>
                          <span className="block text-cap text-ink/40" dir="ltr">
                            {r.phone.name}
                          </span>
                        </span>
                      </Link>
                    </td>
                    <td className="num whitespace-nowrap px-4 py-4 text-body font-black">
                      {formatToman(r.price)}
                      {r.price === cheapest && (
                        <span className="mr-2 rounded-full bg-emerald-50 px-2 py-0.5 text-cap font-bold text-emerald-700">
                          کمترین قیمت
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-small font-semibold">
                      <Link href={`/shops/${r.shopSlug}`} className="inline-flex items-center gap-1.5 hover:text-accent-600">
                        <Store className="h-3.5 w-3.5 text-ink/35" />
                        {r.shop}
                      </Link>
                    </td>
                    <td className="px-4 py-4 text-meta text-ink/55">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 text-accent-600" />
                        {r.warranty}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-meta text-ink/55">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {r.city}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <Link
                        href={`/phones/${r.phone.slug}`}
                        className="grid h-9 w-9 place-items-center rounded-full bg-ink text-accent-300 transition-colors hover:bg-accent hover:text-white"
                        aria-label="مشاهده مشخصات"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* mobile cards */}
          <div className="space-y-3 md:hidden">
            {rows.map((r, i) => (
              <Link
                key={`m-${r.phone.slug}-${r.shop}-${i}`}
                href={`/phones/${r.phone.slug}`}
                className="flex items-center gap-3 rounded-3xl border border-ink/[0.07] bg-white p-4"
              >
                <span className="grid h-[72px] w-[58px] shrink-0 place-items-center rounded-2xl bg-paper p-1.5">
                  <Image src={r.phone.image} alt={r.phone.name} width={48} height={60} className="h-full w-full object-contain" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-small font-extrabold">{r.phone.faName}</span>
                  <span className="num mt-0.5 block text-body font-black text-accent-600">{formatToman(r.price)}</span>
                  <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-cap text-ink/45">
                    <span className="inline-flex items-center gap-1">
                      <Store className="h-3 w-3" />
                      {r.shop}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {r.city}
                    </span>
                  </span>
                </span>
                <ArrowLeft className="h-4 w-4 shrink-0 text-ink/30" />
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
