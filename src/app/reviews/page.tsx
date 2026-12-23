import type { Metadata } from "next";
import { reviews } from "@/lib/data";
import { Breadcrumb, ReviewCard } from "@/components/ui";
import { toFa } from "@/lib/utils";

export const metadata: Metadata = {
  title: "بررسی‌های تخصصی گوشی و تبلت",
  description: "بررسی تخصصی و جامع گوشی‌های موبایل با امتیاز، نقاط قوت و ضعف",
};

export default function ReviewsPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
        <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "بررسی‌های تخصصی" }]} />
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mb-2 inline-flex items-center gap-2 text-meta font-bold text-accent-600">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              آزمایشگاه mobile.ir
            </span>
            <h1 className="text-balance text-[clamp(1.55rem,1.15rem+1.8vw,2.5rem)] font-black leading-[1.5]">بررسی‌های تخصصی محصولات</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/55">
              بررسی کامل پرچمداران و میان‌رده‌ها؛ از طراحی و نمایشگر تا دوربین، عملکرد و باتری
            </p>
          </div>
          <div className="num rounded-2xl border border-ink/10 bg-white px-5 py-3 text-center">
            <p className="text-2xl font-black">{toFa(429)}</p>
            <p className="text-cap text-ink/45">بررسی منتشرشده</p>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <ReviewCard key={r.slug} review={r} />
          ))}
        </div>
      </div>
    </div>
  );
}
