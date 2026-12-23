import type { Metadata } from "next";
import { brands, phones } from "@/lib/data";
import { PricesExplorer } from "@/components/PricesExplorer";
import { Breadcrumb } from "@/components/ui";

export const metadata: Metadata = {
  title: "قیمت گوشی‌های موبایل",
  description: "آخرین قیمت گوشی‌های موبایل در فروشگاه‌های معتبر ایران؛ مقایسه قیمت بین فروشندگان",
};

export default function PricesPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-accent/35 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
        <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "قیمت گوشی‌ها" }]} />
        <div className="mb-8">
          <span className="mb-2 inline-flex items-center gap-2 text-meta font-bold text-accent-600">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            نبض بازار
          </span>
          <h1 className="text-balance text-[clamp(1.55rem,1.15rem+1.8vw,2.5rem)] font-black leading-[1.5]">آخرین قیمت گوشی‌های موبایل</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/55">
            قیمت امروز فروشگاه‌های معتبر را کنار هم ببینید و با خیال راحت‌تر خرید کنید.
          </p>
        </div>
        <PricesExplorer phones={phones} brands={brands} />
      </div>
    </div>
  );
}
