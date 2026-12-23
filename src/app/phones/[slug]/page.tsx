import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowLeftRight,
  BatteryCharging,
  CalendarDays,
  Camera,
  Cpu,
  Eye,
  MapPin,
  ShieldCheck,
  Smartphone,
  Star,
  Store,
} from "lucide-react";
import { phones } from "@/lib/data";
import { Breadcrumb, CategoryPill } from "@/components/ui";
import { formatNumber, formatToman, toFa } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return phones.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const phone = phones.find((p) => p.slug === slug);
  if (!phone) return { title: "محصول پیدا نشد" };
  return {
    title: `مشخصات ${phone.faName} (${phone.name})`,
    description: `مشخصات کامل، قیمت و بررسی ${phone.faName} ${phone.name} در مرجع موبایل ایران`,
  };
}

export default async function PhoneDetailPage({ params }: Params) {
  const { slug } = await params;
  const phone = phones.find((p) => p.slug === slug);
  if (!phone) notFound();

  const related = phones.filter((p) => p.slug !== phone.slug && p.category === phone.category).slice(0, 4);
  const minOffer = Math.min(...phone.offers.map((o) => o.price));

  const specGroups = [
    {
      title: "نمایشگر",
      icon: Eye,
      rows: [
        ["نوع نمایشگر", phone.specs.display],
        ["اندازه", phone.specs.size],
        ["وضوح", phone.specs.resolution],
        ["نرخ نوسازی", phone.specs.refresh],
      ],
    },
    {
      title: "دوربین",
      icon: Camera,
      rows: [
        ["دوربین‌های پشت", phone.specs.camera],
        ["دوربین سلفی", phone.specs.selfie],
      ],
    },
    {
      title: "پردازنده و حافظه",
      icon: Cpu,
      rows: [
        ["تراشه", phone.specs.chipset],
        ["رم", phone.specs.ram],
        ["حافظه داخلی", phone.specs.storage],
        ["سیستم‌عامل", phone.specs.os],
      ],
    },
    {
      title: "باتری و شارژ",
      icon: BatteryCharging,
      rows: [
        ["ظرفیت باتری", phone.specs.battery],
        ["شارژ", phone.specs.charge],
      ],
    },
    {
      title: "بدنه و ابعاد",
      icon: Smartphone,
      rows: [
        ["وزن", phone.specs.weight],
        ["ابعاد", phone.specs.dimensions],
        ["جنس بدنه", phone.specs.material],
        ["رنگ‌ها", phone.specs.colors],
      ],
    },
    {
      title: "ارتباطات",
      icon: ShieldCheck,
      rows: [["شبکه", phone.specs.network]],
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
      <Breadcrumb
        items={[
          { label: "خانه", href: "/" },
          { label: "گوشی‌ها", href: "/phones" },
          { label: `${phone.brandFa} ${phone.faName}` },
        ]}
      />

      {/* hero card */}
      <div className="relative overflow-hidden rounded-[2rem] bg-ink p-5 text-white sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute inset-0 grid-pattern opacity-60" />
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-accent/35 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="relative mx-auto w-full max-w-sm lg:col-span-4">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-linear-to-br from-white via-paper to-accent-soft">
              <Image
                src={phone.image}
                alt={phone.name}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 360px"
                className="object-contain p-8"
              />
              {phone.badge && (
                <span className="absolute right-4 top-4 rounded-full bg-ink px-3 py-1.5 text-cap font-bold text-accent-300">
                  {phone.badge}
                </span>
              )}
            </div>
            <div className="mt-3 flex items-center justify-center gap-2 text-cap text-white/45">
              <CalendarDays className="h-3.5 w-3.5" />
              عرضه: {phone.released}
              <span className="h-1 w-1 rounded-full bg-white/20" />
              <span className="num">{formatNumber(phone.views)} بازدید</span>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <CategoryPill tone="lime">{phone.brandFa}</CategoryPill>
              <span className="rounded-full bg-white/10 px-3 py-1 text-cap text-white/70">
                {phone.category === "phone" ? "گوشی موبایل" : phone.category === "tablet" ? "تبلت" : "ساعت هوشمند"}
              </span>
            </div>
            <h1 className="mt-4 text-[clamp(1.55rem,1.15rem+1.8vw,2.5rem)] font-black leading-[1.5]">
              {phone.faName} <span className="block text-lg font-bold text-white/50 sm:text-2xl">{phone.name}</span>
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-sm font-black text-white">
                <Star className="h-4 w-4 fill-white" />
                <span className="num">{toFa(phone.rating.toFixed(1))}</span>
                <span className="text-cap font-semibold opacity-70">از ۱۰</span>
              </span>
              <span className="text-meta text-white/50">
                (<span className="num">{toFa(phone.votes)}</span> رای)
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-2">
              <div>
                <p className="text-cap text-white/45">قیمت از</p>
                <p className="num text-2xl font-black text-accent-300 sm:text-3xl">{formatToman(phone.price)}</p>
              </div>
              {phone.maxPrice > phone.minPrice && (
                <div>
                  <p className="text-cap text-white/45">تا</p>
                  <p className="num text-lg font-bold text-white/70">{formatToman(phone.maxPrice)}</p>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {phone.highlights.map((h) => (
                <span key={h} className="rounded-full border border-white/15 px-3 py-1.5 text-meta text-white/75">
                  {h}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#offers"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-small font-black text-white shadow-brand transition-transform hover:-translate-y-0.5"
              >
                <Store className="h-4 w-4" />
                مقایسه قیمت {toFa(phone.offers.length)} فروشگاه
              </a>
              <Link
                href={`/compare?add=${phone.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-small font-bold text-white transition-colors hover:border-accent-300 hover:text-accent-300"
              >
                <ArrowLeftRight className="h-4 w-4" />
                مقایسه با گوشی دیگر
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* specs */}
        <div className="lg:col-span-8">
          <h2 className="mb-5 flex items-center gap-2 text-xl font-black sm:text-2xl">
            <span className="h-5 w-1.5 rounded-full bg-brand" />
            مشخصات کامل {phone.faName}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {specGroups.map((g) => {
              const Icon = g.icon;
              return (
                <div key={g.title} className="rounded-3xl border border-ink/[0.07] bg-white p-5">
                  <div className="mb-4 flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-accent-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-body-lg font-black">{g.title}</h3>
                  </div>
                  <dl className="space-y-3">
                    {g.rows.map(([label, value]) => (
                      <div key={label} className="flex items-start justify-between gap-4 border-b border-dashed border-ink/[0.07] pb-2.5 last:border-0 last:pb-0">
                        <dt className="shrink-0 text-meta text-ink/45">{label}</dt>
                        <dd className="text-left text-small font-bold leading-6 text-ink" dir="auto">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-3xl bg-accent-soft p-5 text-small leading-7 text-ink/65">
            <strong className="font-black text-accent-600">نکته:</strong> مشخصات و قیمت‌ها جنبه اطلاع‌رسانی دارند و ممکن است
            بسته به بازار و فروشگاه تغییر کنند. پیش از خرید با فروشگاه تماس بگیرید.
          </div>
        </div>

        {/* offers */}
        <aside className="lg:col-span-4">
          <div id="offers" className="scroll-mt-28 rounded-3xl border border-ink/[0.07] bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-black">فروشندگان و قیمت‌ها</h2>
              <span className="num rounded-full bg-brand px-3 py-1 text-cap font-bold text-white">
                {toFa(phone.offers.length)} فروشگاه
              </span>
            </div>
            <div className="space-y-3">
              {phone.offers.map((o) => (
                <Link
                  key={o.shop}
                  href={`/shops/${o.shopSlug}`}
                  className="group block rounded-2xl border border-ink/[0.07] p-4 transition-colors hover:border-ink"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-small font-extrabold transition-colors group-hover:text-accent-600">{o.shop}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-cap text-ink/45">
                        <MapPin className="h-3 w-3" />
                        {o.city}
                      </p>
                    </div>
                    <span className="num text-small font-black text-ink">
                      {formatToman(o.price)}
                      {o.price === minOffer && (
                        <span className="mr-1 inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-cap font-bold text-emerald-700">
                          کمترین
                        </span>
                      )}
                    </span>
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-cap text-ink/50">
                    <ShieldCheck className="h-3.5 w-3.5 text-accent-600" />
                    {o.warranty}
                  </p>
                </Link>
              ))}
            </div>
            <Link
              href="/prices"
              className="mt-4 flex items-center justify-center gap-1.5 rounded-2xl bg-ink py-3 text-small font-bold text-accent-300 transition-colors hover:bg-ink-700"
            >
              مشاهده جدول کامل قیمت‌ها
              <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-12 sm:mt-16">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-black sm:text-2xl">محصولات مشابه</h2>
            <Link href="/phones" className="text-meta font-bold text-accent-600 hover:text-ink">
              همه محصولات
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/phones/${p.slug}`}
                className="card-hover group rounded-3xl border border-ink/[0.07] bg-white p-4"
              >
                <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-linear-to-br from-accent-soft to-paper">
                  <Image src={p.image} alt={p.name} fill sizes="200px" className="object-contain p-5 transition-transform duration-700 group-hover:scale-105" />
                </span>
                <p className="mt-3 text-cap font-semibold text-accent-600">{p.brandFa}</p>
                <p className="text-body font-extrabold transition-colors group-hover:text-accent-600">{p.faName}</p>
                <p className="num mt-1.5 text-small font-black">{formatToman(p.price)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
