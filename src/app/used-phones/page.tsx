import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { usedPhones } from "@/lib/data";
import { UsedPhonesExplorer } from "@/components/UsedPhonesExplorer";
import { Breadcrumb } from "@/components/ui";
import { toFa } from "@/lib/utils";

export const metadata: Metadata = {
  title: "گوشی‌های فروشی کاربران",
  description: "خرید و فروش گوشی موبایل نو و کارکرده به‌صورت مستقیم بین کاربران؛ آگهی رایگان",
};

export default function UsedPhonesPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-accent/35 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
        <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "گوشی‌های فروشی کاربران" }]} />
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mb-2 inline-flex items-center gap-2 text-meta font-bold text-accent-600">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              بازار کاربران
            </span>
            <h1 className="text-balance text-[clamp(1.55rem,1.15rem+1.8vw,2.5rem)] font-black leading-[1.5]">گوشی‌های فروشی کاربران</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/55">
              آگهی‌های نو و کارکرده کاربران و فروشگاه‌ها؛ مستقیم و بدون واسطه
            </p>
          </div>
          <div className="num rounded-2xl border border-ink/10 bg-white px-5 py-3 text-center">
            <p className="text-2xl font-black">{toFa(56)}</p>
            <p className="text-cap text-ink/45">آگهی فعال</p>
          </div>
        </div>

        <div className="mb-6 flex items-start gap-3 rounded-3xl border border-amber-200 bg-amber-50 px-5 py-4 text-small leading-6 text-amber-900">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            معامله خرید و فروش گوشی مستقیماً میان خریدار و فروشنده و خارج از سایت انجام می‌شود. پیش از پرداخت،{" "}
            <Link href="/used-phones" className="font-bold underline">
              نکات ایمنی خرید و فروش
            </Link>{" "}
            را بخوانید.
          </p>
        </div>

        <UsedPhonesExplorer items={usedPhones} />
      </div>
    </div>
  );
}
