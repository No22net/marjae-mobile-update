import type { Metadata } from "next";
import { Suspense } from "react";
import { phones } from "@/lib/data";
import { CompareTool } from "@/components/CompareTool";
import { Breadcrumb } from "@/components/ui";

export const metadata: Metadata = {
  title: "مقایسه گوشی‌های موبایل",
  description: "دو گوشی را انتخاب کنید و مشخصات، قیمت و امکانات آن‌ها را رو در رو مقایسه کنید",
};

export default function ComparePage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
        <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "مقایسه گوشی‌ها" }]} />
        <div className="mb-8">
          <span className="mb-2 inline-flex items-center gap-2 text-meta font-bold text-accent-600">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            ابزار مقایسه
          </span>
          <h1 className="text-balance text-[clamp(1.55rem,1.15rem+1.8vw,2.5rem)] font-black leading-[1.5]">مقایسه گوشی‌های موبایل</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/55">
            دو محصول را انتخاب کنید و تفاوت مشخصات، قیمت و امکانات آن‌ها را در یک نگاه ببینید.
          </p>
        </div>
        <Suspense fallback={<div className="h-64 animate-pulseSoft rounded-3xl bg-white/60" />}>
          <CompareTool phones={phones} />
        </Suspense>
      </div>
    </div>
  );
}
