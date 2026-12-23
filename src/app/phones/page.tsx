import type { Metadata } from "next";
import { Suspense } from "react";
import { brands, phones } from "@/lib/data";
import { PhonesExplorer } from "@/components/PhonesExplorer";
import { Breadcrumb } from "@/components/ui";
import { toFa } from "@/lib/utils";

export const metadata: Metadata = {
  title: "جدیدترین و پرطرفدارترین گوشی‌ها و تبلت‌ها",
  description: "فهرست گوشی موبایل، تبلت و ساعت هوشمند با مشخصات کامل، قیمت و امتیاز کاربران",
};

export default function PhonesPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
        <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "گوشی‌ها" }]} />
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mb-2 inline-flex items-center gap-2 text-meta font-bold text-accent-600">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              موبایل‌یاب
            </span>
            <h1 className="text-balance text-[clamp(1.55rem,1.15rem+1.8vw,2.5rem)] font-black leading-[1.5]">
              جدیدترین و پرطرفدارترین محصولات
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/55">
              مشخصات کامل، قیمت روز و امتیاز کاربران برای گوشی‌های موبایل، تبلت‌ها و ساعت‌های هوشمند
            </p>
          </div>
          <div className="num rounded-2xl border border-ink/10 bg-white px-5 py-3 text-center">
            <p className="text-2xl font-black">{toFa(phones.length)}</p>
            <p className="text-cap text-ink/45">محصول فعال</p>
          </div>
        </div>
        <Suspense fallback={<div className="h-40 animate-pulseSoft rounded-3xl bg-white/60" />}>
          <PhonesExplorer phones={phones} brands={brands} />
        </Suspense>
      </div>
    </div>
  );
}
