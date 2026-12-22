"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, BadgePlus, MapPin, Search, Signal } from "lucide-react";
import type { SimCard } from "@/lib/data";
import { cn, formatToman, toFa } from "@/lib/utils";

export function SimcardsExplorer({ items }: { items: SimCard[] }) {
  const [type, setType] = useState("همه");
  const [operator, setOperator] = useState("همه");
  const [special, setSpecial] = useState(false);
  const [q, setQ] = useState("");

  const operators = useMemo(() => ["همه", ...Array.from(new Set(items.map((i) => i.operator)))], [items]);

  const filtered = useMemo(() => {
    const query = q.trim().replace(/\s/g, "");
    return items.filter((s) => {
      const okType = type === "همه" || s.type === type;
      const okOp = operator === "همه" || s.operator === operator;
      const okSpecial = !special || s.special;
      const okQ = !query || `${s.prefix}${s.number}`.replace(/\s/g, "").includes(query) || s.seller.includes(query);
      return okType && okOp && okSpecial && okQ;
    });
  }, [items, type, operator, special, q]);

  return (
    <div>
      <div className="mb-6 rounded-3xl border border-ink/[0.07] bg-white p-5">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="جستجوی شماره…"
              aria-label="جستجوی شماره سیم‌کارت"
              className="h-11 w-full rounded-2xl border border-ink/10 bg-paper pr-10 pl-4 text-[13px] outline-none focus:border-ink focus:bg-white"
            />
          </div>
          <select value={operator} onChange={(e) => setOperator(e.target.value)} aria-label="اپراتور" className="h-11 rounded-2xl border border-ink/10 bg-paper px-3 text-[13px] font-semibold outline-none focus:border-ink">
            {operators.map((o) => (
              <option key={o} value={o}>{o === "همه" ? "همه اپراتورها" : o}</option>
            ))}
          </select>
          <select value={type} onChange={(e) => setType(e.target.value)} aria-label="نوع خط" className="h-11 rounded-2xl border border-ink/10 bg-paper px-3 text-[13px] font-semibold outline-none focus:border-ink">
            <option value="همه">دائمی و اعتباری</option>
            <option value="دائمی">دائمی</option>
            <option value="اعتباری">اعتباری</option>
          </select>
          <button
            type="button"
            onClick={() => setSpecial((s) => !s)}
            className={cn(
              "h-11 rounded-2xl px-4 text-[13px] font-bold transition-colors",
              special ? "bg-ink text-lime" : "bg-paper text-ink/60 hover:text-ink"
            )}
          >
            فقط شماره‌های رند
          </button>
        </div>
        <p className="mt-4 border-t border-ink/5 pt-4 text-[11.5px] text-ink/45">
          <span className="num font-bold text-ink">{toFa(filtered.length)}</span> آگهی فعال
        </p>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <article key={s.id} className="card-hover group flex flex-col rounded-3xl border border-ink/[0.07] bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-soft px-3 py-1 text-[11px] font-bold text-violet">
                    <Signal className="h-3 w-3" />
                    {s.operator}
                  </span>
                  <p className="num mt-4 text-[22px] font-black tracking-wide text-ink" dir="ltr">
                    {s.prefix} {s.number}
                  </p>
                </div>
                {s.special && (
                  <span className="rounded-full bg-lime px-3 py-1 text-[10.5px] font-black text-ink">رند</span>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-semibold text-ink/60">
                <span className="rounded-full bg-paper px-3 py-1">{s.status}</span>
                <span className="rounded-full bg-paper px-3 py-1">{s.type}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-paper px-3 py-1">
                  <MapPin className="h-3 w-3" />
                  {s.city}
                </span>
              </div>

              <p className="mt-3 line-clamp-2 text-[12px] leading-6 text-ink/50">{s.note}</p>

              <div className="mt-auto flex items-end justify-between gap-2 pt-5">
                <div>
                  <span className="block text-[10.5px] text-ink/40">قیمت</span>
                  <span className="num block text-[15px] font-black text-ink">
                    {s.price ? formatToman(s.price) : "توافقی"}
                  </span>
                </div>
                <Link
                  href={`/simcards/${s.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[12px] font-bold text-lime transition-colors group-hover:bg-violet group-hover:text-white"
                >
                  جزئیات آگهی
                  <ArrowLeft className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-ink/15 bg-white/60 px-6 py-16 text-center">
          <p className="text-lg font-extrabold">آگهی‌ای پیدا نشد</p>
          <p className="mt-2 text-sm text-ink/50">فیلترها را تغییر دهید یا شماره دیگری جستجو کنید.</p>
        </div>
      )}

      <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl bg-ink p-6 text-white sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-lime text-ink">
            <BadgePlus className="h-5 w-5" />
          </span>
          <div>
            <p className="text-base font-black">سیم‌کارت خود را برای فروش ثبت کنید</p>
            <p className="mt-0.5 text-xs text-white/50">درج آگهی سیم‌کارت رایگان است.</p>
          </div>
        </div>
        <Link href="/simcards" className="shrink-0 rounded-full bg-lime px-5 py-3 text-[12.5px] font-black text-ink">
          درج آگهی رایگان
        </Link>
      </div>
    </div>
  );
}
