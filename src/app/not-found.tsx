import Link from "next/link";
import { ArrowLeft, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <div className="relative">
        <p className="num text-[120px] font-black leading-none text-ink/10 sm:text-[180px]">۴۰۴</p>
        <span className="absolute inset-0 grid place-items-center">
          <Search className="h-14 w-14 text-accent-600" />
        </span>
      </div>
      <h1 className="mt-4 text-balance text-3xl font-black leading-snug">این صفحه پیدا نشد</h1>
      <p className="mt-3 max-w-md text-sm leading-7 text-ink/55">
        ممکن است آدرس تغییر کرده باشد یا محصول مورد نظر حذف شده باشد. از طریق دکمه‌های زیر ادامه دهید.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-black text-accent-300 transition-transform hover:-translate-y-0.5"
        >
          <Home className="h-4 w-4" />
          صفحه اصلی
        </Link>
        <Link
          href="/phones"
          className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3 text-sm font-bold transition-colors hover:border-ink"
        >
          فهرست گوشی‌ها
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
