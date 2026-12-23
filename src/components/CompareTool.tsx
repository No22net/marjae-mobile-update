"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ArrowLeftRight, Check, X } from "lucide-react";
import type { Phone } from "@/lib/data";
import { formatToman, toFa } from "@/lib/utils";

const rows: { label: string; get: (p: Phone) => string }[] = [
  { label: "قیمت از", get: (p) => formatToman(p.price) },
  { label: "امتیاز کاربران", get: (p) => `${toFa(p.rating.toFixed(1))} از ۱۰` },
  { label: "نوع نمایشگر", get: (p) => p.specs.display },
  { label: "اندازه نمایشگر", get: (p) => p.specs.size },
  { label: "وضوح", get: (p) => p.specs.resolution },
  { label: "نرخ نوسازی", get: (p) => p.specs.refresh },
  { label: "تراشه", get: (p) => p.specs.chipset },
  { label: "رم", get: (p) => p.specs.ram },
  { label: "حافظه داخلی", get: (p) => p.specs.storage },
  { label: "دوربین‌های پشت", get: (p) => p.specs.camera },
  { label: "دوربین سلفی", get: (p) => p.specs.selfie },
  { label: "باتری", get: (p) => p.specs.battery },
  { label: "شارژ", get: (p) => p.specs.charge },
  { label: "سیستم‌عامل", get: (p) => p.specs.os },
  { label: "وزن", get: (p) => p.specs.weight },
  { label: "ابعاد", get: (p) => p.specs.dimensions },
  { label: "شبکه", get: (p) => p.specs.network },
  { label: "جنس بدنه", get: (p) => p.specs.material },
];

export function CompareTool({ phones }: { phones: Phone[] }) {
  const searchParams = useSearchParams();
  const add = searchParams.get("add");
  const addPhone = phones.find((p) => p.slug === add);

  const [leftSlug, setLeftSlug] = useState(addPhone ? addPhone.slug : phones[0]?.slug ?? "");
  const [rightSlug, setRightSlug] = useState(
    addPhone ? phones.find((p) => p.slug !== addPhone.slug)?.slug ?? "" : phones[1]?.slug ?? ""
  );

  const left = phones.find((p) => p.slug === leftSlug);
  const right = phones.find((p) => p.slug === rightSlug);

  if (!left || !right) return null;

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2">
        {[left, right].map((p, idx) => (
          <div key={idx} className="overflow-hidden rounded-3xl border border-ink/[0.07] bg-white">
            <div className="relative aspect-[16/9] bg-linear-to-br from-accent-soft via-paper to-paper">
              <Image src={p.image} alt={p.name} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-6" />
              {p.badge && (
                <span className="absolute right-4 top-4 rounded-full bg-ink px-3 py-1 text-cap font-bold text-accent-300">
                  {p.badge}
                </span>
              )}
            </div>
            <div className="p-5">
              <label className="mb-2 block text-cap font-bold text-ink/45">
                {idx === 0 ? "گوشی اول" : "گوشی دوم"}
              </label>
              <select
                value={p.slug}
                onChange={(e) => (idx === 0 ? setLeftSlug(e.target.value) : setRightSlug(e.target.value))}
                aria-label={idx === 0 ? "انتخاب گوشی اول" : "انتخاب گوشی دوم"}
                className="h-12 w-full rounded-2xl border border-ink/10 bg-paper px-4 text-small font-bold outline-none focus:border-ink focus:bg-white"
              >
                {phones.map((x) => (
                  <option key={x.slug} value={x.slug} disabled={x.slug === (idx === 0 ? rightSlug : leftSlug)}>
                    {x.faName} — {x.name}
                  </option>
                ))}
              </select>
              <div className="mt-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-black leading-8">{p.faName}</p>
                  <p className="text-meta text-ink/45" dir="ltr">
                    {p.name}
                  </p>
                </div>
                <Link
                  href={`/phones/${p.slug}`}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-accent-300 transition-colors hover:bg-accent hover:text-white"
                  aria-label={`مشخصات ${p.faName}`}
                >
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-3xl border border-ink/[0.07] bg-white">
        <div className="grid grid-cols-2 items-center gap-x-3 gap-y-2 bg-ink px-3 py-3.5 text-meta font-bold text-white sm:grid-cols-[1fr_1.2fr_1.2fr] sm:gap-3 sm:px-6 sm:py-4">
          <span className="col-span-2 flex items-center gap-1.5 text-accent-300 sm:col-span-1">
            <ArrowLeftRight className="h-4 w-4" />
            مقایسه مشخصات
          </span>
          <span className="text-center">{left.faName}</span>
          <span className="text-center">{right.faName}</span>
        </div>
        <div className="divide-y divide-ink/5">
          {rows.map((r) => {
            const a = r.get(left);
            const b = r.get(right);
            const diff = a !== b;
            return (
              <div key={r.label} className="grid grid-cols-2 items-start gap-x-3 gap-y-2 px-3 py-3.5 sm:grid-cols-[1fr_1.2fr_1.2fr] sm:gap-3 sm:px-6 sm:py-4">
                <span className="col-span-2 border-b border-ink/5 pb-1.5 text-meta font-semibold text-ink/45 sm:col-span-1 sm:border-0 sm:pb-0">{r.label}</span>
                <span
                  className={`flex items-start justify-center gap-1.5 text-center text-meta font-bold leading-6 ${
                    diff ? "text-ink" : "text-ink/55"
                  }`}
                >
                  {diff ? <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-accent-600" /> : <X className="mt-1 h-3.5 w-3.5 shrink-0 text-ink/25" />}
                  <span dir="auto">{a}</span>
                </span>
                <span
                  className={`flex items-start justify-center gap-1.5 text-center text-meta font-bold leading-6 ${
                    diff ? "text-ink" : "text-ink/55"
                  }`}
                >
                  {diff ? <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-accent-600" /> : <X className="mt-1 h-3.5 w-3.5 shrink-0 text-ink/25" />}
                  <span dir="auto">{b}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {[left, right].map((p) => (
          <Link
            key={p.slug}
            href={`/phones/${p.slug}`}
            className="flex items-center justify-between gap-3 rounded-3xl border border-brand-100 bg-accent-soft p-5 transition-colors hover:border-accent-300"
          >
            <span>
              <span className="block text-cap font-bold text-ink/55">قیمت و فروشندگان</span>
              <span className="block text-body-lg font-black">{p.faName}</span>
            </span>
            <span className="num text-small font-black">{formatToman(p.price)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
