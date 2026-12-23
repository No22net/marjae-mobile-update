import type { Metadata } from "next";
import { simCards } from "@/lib/data";
import { SimcardsExplorer } from "@/components/SimcardsExplorer";
import { Breadcrumb } from "@/components/ui";
import { formatNumber, toFa } from "@/lib/utils";

export const metadata: Metadata = {
  title: "سیم‌کارت‌های فروشی کاربران",
  description: "خرید و فروش سیم‌کارت دائمی و اعتباری، شماره‌های رند و معمولی به‌صورت مستقیم بین کاربران",
};

export default function SimcardsPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
        <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "سیم‌کارت‌های فروشی کاربران" }]} />
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mb-2 inline-flex items-center gap-2 text-meta font-bold text-accent-600">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              بازار شماره‌ها
            </span>
            <h1 className="text-balance text-[clamp(1.55rem,1.15rem+1.8vw,2.5rem)] font-black leading-[1.5]">سیم‌کارت‌های فروشی کاربران</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/55">
              شماره‌های رند و معمولی، دائمی و اعتباری از سراسر کشور
            </p>
          </div>
          <div className="num rounded-2xl border border-ink/10 bg-white px-5 py-3 text-center">
            <p className="text-2xl font-black">{formatNumber(1248)}</p>
            <p className="text-cap text-ink/45">آگهی فعال</p>
          </div>
        </div>

        <div className="mb-6 rounded-3xl border border-ink/[0.07] bg-brand/50 px-5 py-4 text-small leading-7 text-white/75">
          <strong className="font-black">توجه:</strong> معامله خرید و فروش سیم‌کارت مستقیماً میان خریدار و فروشنده و خارج
          از سایت انجام می‌شود. درج آگهی سیم‌کارت{" "}
          <span className="num font-bold">{toFa("نو")}</span> و کارکرده رایگان است.
        </div>

        <SimcardsExplorer items={simCards} />
      </div>
    </div>
  );
}
