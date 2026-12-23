import Link from "next/link";
import Image from "next/image";
import { ArrowUpLeft } from "lucide-react";
import { NAV_ITEMS } from "@/lib/nav";

const sections = [
  { title: "اخبار و مقاله", links: [{ href: "/news", label: "تازه‌ترین اخبار" }, { href: "/reviews", label: "بررسی‌های تخصصی" }, { href: "/videos", label: "ویدئوها" }, { href: "/news?cat=پرونده ویژه", label: "پرونده‌های ویژه" }] },
  { title: "گوشی و قیمت", links: [{ href: "/phones", label: "فهرست گوشی‌ها" }, { href: "/prices", label: "آخرین قیمت‌ها" }, { href: "/compare", label: "مقایسه گوشی‌ها" }, { href: "/phones?category=tablet", label: "تبلت و ساعت هوشمند" }] },
  { title: "بازار و فروشگاه", links: [{ href: "/used-phones", label: "گوشی‌های فروشی کاربران" }, { href: "/simcards", label: "سیم‌کارت‌های فروشی" }, { href: "/shops", label: "فهرست فروشگاه‌ها" }, { href: "/used-phones", label: "درج آگهی رایگان" }] },
];

export function Footer() {
  return (
    <footer className="relative mt-12 sm:mt-16 overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-2xl bg-white p-1">
                <Image src="/images/logo.png" alt="مرجع موبایل ایران" width={40} height={40} className="h-full w-full rounded-xl object-cover" />
              </span>
              <div>
                <p className="text-lg font-black">مرجع موبایل ایران</p>
                <p className="text-meta text-white/45">mobile.ir · بازطراحی مدرن ۱۴۰۵</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
              مرجع تخصصی اخبار، قیمت لحظه‌ای، مشخصات و بررسی گوشی، تبلت و ساعت هوشمند در ایران. این نسخه یک
              بازطراحی مستقل از رابط کاربری سایت اصلی است.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[
                { label: "اینستاگرام", path: "M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.3-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4Zm0 2.2a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm6.4-2.9a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0Z", stroke: false },
                { label: "تلگرام", path: "M21.6 3.4 2.9 10.6c-1.1.4-1.1 1.9 0 2.4l4.6 1.8 1.8 5.5c.3.9 1.4 1.2 2.1.6l2.5-2.2 4.4 3.2c.8.6 1.9.1 2.1-.8l3-15.6c.2-1.1-.8-2.1-1.8-1.7ZM9.4 14.4l9.2-5.8-7.4 6.8-.4 3.3-1.4-4.3Z", stroke: false },
                { label: "ایکس", path: "M18.9 2.5h3.4l-7.4 8.5 8.7 11.5h-6.8l-5.3-7-6.1 7H1.9l7.9-9.1L1.5 2.5h7l4.8 6.4 5.6-6.4Zm-1.2 17.4h1.9L6.1 4.4H4l13.7 15.5Z", stroke: false },
                { label: "یوتیوب", path: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z", stroke: false },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-accent-300 hover:text-accent-300"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-6">
            {sections.map((s) => (
              <div key={s.title}>
                <p className="mb-4 text-sm font-bold text-accent-300">{s.title}</p>
                <ul className="space-y-3 text-small text-white/60">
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
            <p className="mb-4 text-sm font-bold text-accent-300">دسترسی سریع</p>
            <ul className="space-y-3 text-small text-white/60">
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

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-meta text-white/40 sm:flex-row">
          <p>© ۱۴۰۵ مرجع موبایل ایران · تمامی حقوق محفوظ است.</p>
          <p>
            طراحی و توسعه مجدد با <span className="text-accent-300">Next.js</span> و <span className="text-accent-300">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
