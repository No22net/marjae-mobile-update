"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, X, Smartphone, Rss, Clock } from "lucide-react";
import { SearchBox } from "./SearchBox";
import { NAV_ITEMS } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="مرجع موبایل ایران">
      <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-lime text-ink shadow-lime transition-transform duration-300 group-hover:-rotate-6">
        <Smartphone className="h-5 w-5" strokeWidth={2.6} />
        <span className="absolute -left-1 -top-1 h-3 w-3 rounded-full border-2 border-paper bg-violet" />
      </span>
      <span className="leading-tight">
        <span className={cn("block text-[17px] font-black tracking-tight", light ? "text-white" : "text-ink")}>
          مرجع موبایل ایران
        </span>
        <span className={cn("block text-[11px] font-medium", light ? "text-white/50" : "text-ink/45")}>
          mobile.ir · نسخه بازطراحی
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50">
      {/* top utility bar */}
      <div className="hidden bg-ink text-white/60 lg:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 text-[12px]">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-lime" />
              دوشنبه ۳۰ آذر ۱۴۰۵
            </span>
            <span className="text-white/25">|</span>
            <span>مرجع تخصصی موبایل، تبلت و گجت در ایران</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/compare" className="transition-colors hover:text-lime">
              مقایسه گوشی‌ها
            </Link>
            <Link href="/shops" className="transition-colors hover:text-lime">
              ثبت فروشگاه
            </Link>
            <Link href="/news" className="flex items-center gap-1.5 transition-colors hover:text-lime">
              <Rss className="h-3.5 w-3.5" />
              خوراک خبری
            </Link>
          </div>
        </div>
      </div>

      {/* main bar */}
      <div
        className={cn(
          "border-b transition-all duration-300",
          scrolled ? "glass border-ink/10 shadow-[0_10px_30px_-24px_rgba(11,15,20,.5)]" : "border-transparent bg-paper"
        )}
      >
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo />

          <nav className="hidden items-center gap-0.5 xl:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-[13.5px] font-semibold transition-colors",
                  isActive(item.href)
                    ? "bg-ink text-lime"
                    : "text-ink/70 hover:bg-ink/5 hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((s) => !s)}
              aria-label="جستجو"
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white/60 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-lime"
            >
              {searchOpen ? <X className="h-[18px] w-[18px]" /> : <Search className="h-[18px] w-[18px]" />}
            </button>
            <Link
              href="/compare"
              className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-ink-700 md:inline-flex"
            >
              <span className="h-1.5 w-1.5 animate-pulseSoft rounded-full bg-lime" />
              مقایسه گوشی‌ها
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="منو"
              className="grid h-10 w-10 place-items-center rounded-full bg-ink text-lime xl:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-ink/10 bg-white/95">
            <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
              <SearchBox autoFocus onClose={() => setSearchOpen(false)} />
            </div>
          </div>
        )}
      </div>

      {/* mobile drawer */}
      <div
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "fixed inset-0 z-[70] transition-opacity duration-300 xl:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <aside
          className={cn(
            "absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-ink text-white shadow-2xl transition-transform duration-300",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <Logo light />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="بستن منو"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="px-5 py-5">
            <SearchBox dark onClose={() => setOpen(false)} />
          </div>

          <nav className="flex-1 overflow-y-auto px-4 pb-6">
            {NAV_ITEMS.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "mb-1 flex items-center justify-between rounded-2xl px-4 py-3.5 text-[15px] font-bold transition-colors",
                  isActive(item.href) ? "bg-lime text-ink" : "text-white/75 hover:bg-white/5 hover:text-white"
                )}
              >
                <span>{item.label}</span>
                <span className="num text-xs opacity-50">۰{i + 1}</span>
              </Link>
            ))}
            <Link
              href="/compare"
              onClick={() => setOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-2xl border border-lime/40 px-4 py-3.5 text-sm font-bold text-lime"
            >
              مقایسه دو گوشی
            </Link>
          </nav>

          <div className="border-t border-white/10 px-5 py-4 text-[12px] leading-6 text-white/45">
            مرجع موبایل ایران · نسخه بازطراحی‌شده ۱۴۰۵
          </div>
        </aside>
      </div>
    </header>
  );
}
