import Link from "next/link";
import { ArrowUpLeft, Instagram, Send, Twitter, Youtube, Smartphone } from "lucide-react";
import { NAV_ITEMS } from "@/lib/nav";

const sections = [
  { title: "اخبار و مقاله", links: [{ href: "/news", label: "تازه‌ترین اخبار" }, { href: "/reviews", label: "بررسی‌های تخصصی" }, { href: "/videos", label: "ویدئوها" }, { href: "/news?cat=پرونده ویژه", label: "پرونده‌های ویژه" }] },
  { title: "گوشی و قیمت", links: [{ href: "/phones", label: "فهرست گوشی‌ها" }, { href: "/prices", label: "آخرین قیمت‌ها" }, { href: "/compare", label: "مقایسه گوشی‌ها" }, { href: "/phones?category=tablet", label: "تبلت و ساعت هوشمند" }] },
  { title: "بازار و فروشگاه", links: [{ href: "/used-phones", label: "گوشی‌های فروشی کاربران" }, { href: "/simcards", label: "سیم‌کارت‌های فروشی" }, { href: "/shops", label: "فهرست فروشگاه‌ها" }, { href: "/used-phones", label: "درج آگهی رایگان" }] },
];

export function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-violet/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-lime/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lime text-ink">
                <Smartphone className="h-6 w-6" strokeWidth={2.6} />
              </span>
              <div>
                <p className="text-lg font-black">مرجع موبایل ایران</p>
                <p className="text-xs text-white/45">mobile.ir · بازطراحی مدرن ۱۴۰۵</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
              مرجع تخصصی اخبار، قیمت لحظه‌ای، مشخصات و بررسی گوشی، تبلت و ساعت هوشمند در ایران. این نسخه یک
              بازطراحی مستقل از رابط کاربری سایت اصلی است.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[Instagram, Send, Twitter, Youtube].map((Icon, i) => (
                <span
                  key={i}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-lime hover:text-lime"
                >
                  <Icon className="h-4 w-4" />
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-6">
            {sections.map((s) => (
              <div key={s.title}>
                <p className="mb-4 text-sm font-bold text-lime">{s.title}</p>
                <ul className="space-y-3 text-[13px] text-white/60">
                  {s.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="underline-sweep transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2">
            <p className="mb-4 text-sm font-bold text-lime">دسترسی سریع</p>
            <ul className="space-y-3 text-[13px] text-white/60">
              {NAV_ITEMS.slice(1, 7).map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-flex items-center gap-1 transition-colors hover:text-white">
                    <ArrowUpLeft className="h-3.5 w-3.5 opacity-50" />
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>© ۱۴۰۵ مرجع موبایل ایران · تمامی حقوق محفوظ است.</p>
          <p>
            طراحی و توسعه مجدد با <span className="text-lime">Next.js</span> و <span className="text-lime">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
