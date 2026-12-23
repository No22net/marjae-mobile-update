import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, MapPin, Phone, ShieldCheck, Star, Store } from "lucide-react";
import { phones, shops } from "@/lib/data";
import { Breadcrumb, CategoryPill } from "@/components/ui";
import { formatToman, toFa } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return shops.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const shop = shops.find((s) => s.slug === slug);
  if (!shop) return { title: "فروشگاه پیدا نشد" };
  return { title: `${shop.name} | فروشگاه موبایل در ${shop.province}`, description: shop.description };
}

export default async function ShopDetailPage({ params }: Params) {
  const { slug } = await params;
  const shop = shops.find((s) => s.slug === slug);
  if (!shop) notFound();

  const listings = phones.flatMap((p) => p.offers.filter((o) => o.shopSlug === shop.slug).map((o) => ({ phone: p, offer: o })));
  const others = shops.filter((s) => s.slug !== shop.slug).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
      <Breadcrumb
        items={[
          { label: "خانه", href: "/" },
          { label: "فروشگاه‌های موبایل", href: "/shops" },
          { label: shop.name },
        ]}
      />

      <div className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-white sm:p-9">
        <div className="pointer-events-none absolute inset-0 grid-pattern opacity-60" />
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-[1.5rem] bg-accent text-3xl font-black text-white">
              {shop.name.replace("فروشگاه ", "").slice(0, 1)}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <CategoryPill tone="lime">فروشنده معتبر</CategoryPill>
                {shop.verified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-cap text-white/75">
                    <ShieldCheck className="h-3.5 w-3.5 text-accent-300" />
                    فروشگاه ویژه
                  </span>
                )}
              </div>
              <h1 className="mt-3 text-[clamp(1.5rem,1.15rem+1.6vw,2.375rem)] font-black">{shop.name}</h1>
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-small text-white/55">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-accent-300" />
                  {shop.province}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="num">{toFa(shop.rating.toFixed(1))}</span> از ۵
                </span>
                <span className="num">{toFa(shop.phones)} گوشی موجود</span>
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={`tel:${shop.phone}`}
              className="num inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-small font-black text-white"
              dir="ltr"
            >
              <Phone className="h-4 w-4" />
              {shop.phone}
            </a>
            <Link
              href="/prices"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-small font-bold text-white hover:border-accent-300 hover:text-accent-300"
            >
              مقایسه قیمت‌ها
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-3xl border border-ink/[0.07] bg-white p-6">
            <h2 className="text-lg font-black">درباره فروشگاه</h2>
            <p className="mt-3 text-body leading-8 text-ink/70">{shop.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {shop.tags.map((t) => (
                <span key={t} className="rounded-full bg-paper px-3.5 py-1.5 text-meta font-semibold text-ink/65">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-paper p-4">
                <p className="flex items-center gap-1.5 text-cap text-ink/45">
                  <Clock className="h-3.5 w-3.5" />
                  ساعات کاری
                </p>
                <p className="num mt-1.5 text-small font-bold">{toFa(shop.hours)}</p>
              </div>
              <div className="rounded-2xl bg-paper p-4">
                <p className="flex items-center gap-1.5 text-cap text-ink/45">
                  <Store className="h-3.5 w-3.5" />
                  سال آغاز فعالیت
                </p>
                <p className="num mt-1.5 text-small font-bold">{shop.since}</p>
              </div>
              <div className="rounded-2xl bg-paper p-4">
                <p className="flex items-center gap-1.5 text-cap text-ink/45">
                  <MapPin className="h-3.5 w-3.5" />
                  استان
                </p>
                <p className="mt-1.5 text-small font-bold">{shop.province}</p>
              </div>
            </div>
            <div className="mt-4 flex items-start gap-2 rounded-2xl bg-paper p-4 text-small leading-7 text-ink/70">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-accent-600" />
              {shop.address}
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-black sm:text-xl">گوشی‌های موجود در این فروشگاه</h2>
              <span className="num rounded-full bg-brand px-3 py-1 text-cap font-bold">
                {toFa(listings.length)} مورد
              </span>
            </div>
            {listings.length > 0 ? (
              <div className="overflow-hidden rounded-3xl border border-ink/[0.07] bg-white">
                <div className="divide-y divide-ink/5">
                  {listings.map(({ phone, offer }) => (
                    <Link
                      key={phone.slug + offer.price}
                      href={`/phones/${phone.slug}`}
                      className="group flex items-center gap-4 p-4 transition-colors hover:bg-paper/60"
                    >
                      <span className="grid h-16 w-14 shrink-0 place-items-center rounded-2xl bg-paper p-1.5">
                        <Image src={phone.image} alt={phone.name} width={48} height={58} className="h-full w-full object-contain" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-body font-extrabold transition-colors group-hover:text-accent-600">
                          {phone.faName}
                        </span>
                        <span className="mt-0.5 block text-cap text-ink/40" dir="ltr">
                          {phone.name}
                        </span>
                        <span className="mt-1 block text-cap text-ink/45">{offer.warranty}</span>
                      </span>
                      <span className="num shrink-0 text-left text-body font-black">
                        {formatToman(offer.price)}
                        <ArrowLeft className="mr-auto mt-1.5 h-4 w-4 text-ink/30 transition-transform group-hover:-translate-x-1" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-ink/15 bg-white/60 p-8 text-center text-sm text-ink/50">
                هنوز قیمتی برای این فروشگاه ثبت نشده است.
              </div>
            )}
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28 space-y-5">
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-accent-soft via-paper to-brand-100 p-6">
              <div className="dot-pattern absolute inset-0 opacity-60" />
              <div className="relative">
                <p className="text-meta font-bold text-accent-600">موقعیت فروشگاه</p>
                <p className="mt-2 text-body font-extrabold leading-7">{shop.address}</p>
                <p className="mt-1 text-meta text-ink/50">{shop.province}</p>
                <div className="mt-4 flex h-28 items-center justify-center rounded-2xl border border-ink/5 bg-white/70">
                  <span className="flex items-center gap-2 text-meta font-bold text-ink/55">
                    <MapPin className="h-4 w-4 text-accent-600" />
                    {shop.province} · {shop.name}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-ink/[0.07] bg-white p-5">
              <h2 className="mb-4 flex items-center gap-2 text-sm font-black">
                <span className="h-4 w-1 rounded-full bg-brand" />
                فروشگاه‌های دیگر
              </h2>
              <div className="space-y-3">
                {others.map((s) => (
                  <Link key={s.slug} href={`/shops/${s.slug}`} className="group flex items-center justify-between gap-2 rounded-2xl border border-ink/5 p-3 transition-colors hover:border-ink">
                    <span className="flex items-center gap-2.5">
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-meta font-black text-accent-300">
                        {s.name.replace("فروشگاه ", "").slice(0, 1)}
                      </span>
                      <span>
                        <span className="block text-small font-bold transition-colors group-hover:text-accent-600">{s.name}</span>
                        <span className="block text-cap text-ink/45">{s.province}</span>
                      </span>
                    </span>
                    <ArrowLeft className="h-3.5 w-3.5 text-ink/25" />
                  </Link>
                ))}
              </div>
              <Link
                href="/shops"
                className="mt-4 flex items-center justify-center gap-1.5 rounded-2xl bg-paper py-3 text-meta font-bold transition-colors hover:bg-ink hover:text-accent-300"
              >
                همه فروشگاه‌ها
                <ArrowLeft className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
