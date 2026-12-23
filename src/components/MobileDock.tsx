"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Newspaper, Tags, ArrowLeftRight, Store } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "خانه", icon: Home },
  { href: "/news", label: "اخبار", icon: Newspaper },
  { href: "/prices", label: "قیمت‌ها", icon: Tags },
  { href: "/compare", label: "مقایسه", icon: ArrowLeftRight },
  { href: "/shops", label: "فروشگاه", icon: Store },
];

export function MobileDock() {
  const pathname = usePathname();
  return (
    <nav className="safe-bottom fixed inset-x-2 bottom-0 z-40 px-1 pt-1 md:hidden" aria-label="دسترسی سریع موبایل">
      <div className="glass flex items-center justify-between rounded-3xl border border-white/60 px-2 py-1.5 shadow-lift">
        {items.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-2 text-cap font-bold transition-colors",
                active ? "bg-brand text-white" : "text-ink/60"
              )}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.6 : 2} />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
