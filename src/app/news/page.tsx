import type { Metadata } from "next";
import { news, newsCategories } from "@/lib/data";
import { NewsExplorer } from "@/components/NewsExplorer";
import { Breadcrumb } from "@/components/ui";
import { toFa } from "@/lib/utils";

export const metadata: Metadata = {
  title: "اخبار و خواندنی‌های موبایل",
  description: "تازه‌ترین اخبار دنیای موبایل، تبلت و گجت؛ رونمایی‌ها، شایعات و تحلیل‌های بازار",
};

export default function NewsPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-lime/30 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
        <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "اخبار" }]} />
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold text-violet">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              اتاق خبر
            </span>
            <h1 className="text-balance text-3xl font-black leading-snug sm:text-[40px]">اخبار و خواندنی‌های موبایل</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/55">
              پوشش کامل رونمایی محصولات، شایعات، مقایسه‌ها و راهنماهای کاربردی دنیای موبایل
            </p>
          </div>
          <div className="num rounded-2xl border border-ink/10 bg-white px-5 py-3 text-center">
            <p className="text-2xl font-black">{toFa(6046)}</p>
            <p className="text-[11px] text-ink/45">خبر منتشرشده</p>
          </div>
        </div>
        <NewsExplorer articles={news} categories={newsCategories} />
      </div>
    </div>
  );
}
