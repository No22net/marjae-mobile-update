import type { Metadata } from "next";
import { provinces, shops } from "@/lib/data";
import { ShopsExplorer } from "@/components/ShopsExplorer";
import { Breadcrumb } from "@/components/ui";
import { formatNumber } from "@/lib/utils";

export const metadata: Metadata = {
  title: "فروشگاه‌های موبایل و فعالان بازار",
  description: "فهرست فروشگاه‌های معتبر موبایل در سراسر ایران با آدرس، تلفن و گوشی‌های موجود",
};

export default function ShopsPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-accent/35 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
        <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "فروشگاه‌های موبایل" }]} />
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mb-2 inline-flex items-center gap-2 text-meta font-bold text-accent-600">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              فعالان موبایل
            </span>
            <h1 className="text-balance text-[clamp(1.55rem,1.15rem+1.8vw,2.5rem)] font-black leading-[1.5]">فروشگاه‌های موبایل</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/55">
              فروشگاه‌های معتبر سراسر کشور با آدرس، شماره تماس، ساعات کاری و گوشی‌های موجود
            </p>
          </div>
          <div className="num rounded-2xl border border-ink/10 bg-white px-5 py-3 text-center">
            <p className="text-2xl font-black">{formatNumber(265)}</p>
            <p className="text-cap text-ink/45">فروشگاه عضو</p>
          </div>
        </div>
        <ShopsExplorer shops={shops} provinces={provinces} />
      </div>
    </div>
  );
}
