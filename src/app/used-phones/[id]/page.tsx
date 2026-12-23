import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin, Phone, ShieldCheck, Smartphone, Store, User } from "lucide-react";
import { usedPhones } from "@/lib/data";
import { Breadcrumb, CategoryPill } from "@/components/ui";
import { formatToman } from "@/lib/utils";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return usedPhones.map((u) => ({ id: String(u.id) }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const ad = usedPhones.find((u) => u.id === Number(id));
  if (!ad) return { title: "آگهی پیدا نشد" };
  return { title: `${ad.title} ${ad.condition === "نو" ? "نو" : "کارکرده"}`, description: ad.note ?? `آگهی فروش ${ad.title} در ${ad.city}` };
}

export default async function UsedPhoneDetailPage({ params }: Params) {
  const { id } = await params;
  const ad = usedPhones.find((u) => u.id === Number(id));
  if (!ad) notFound();

  const similar = usedPhones.filter((u) => u.id !== ad.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
      <Breadcrumb
        items={[
          { label: "خانه", href: "/" },
          { label: "گوشی‌های فروشی کاربران", href: "/used-phones" },
          { label: ad.title },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-linear-to-br from-accent-soft via-paper to-paper">
            {ad.image ? (
              <Image src={ad.image} alt={ad.title} fill priority sizes="(max-width: 1024px) 100vw, 58vw" className="object-contain p-10" />
            ) : (
              <span className="absolute inset-0 grid place-items-center">
                <Smartphone className="h-24 w-24 text-ink/15" strokeWidth={1.2} />
              </span>
            )}
            <div className="absolute right-4 top-4 flex gap-2">
              <CategoryPill tone={ad.condition === "نو" ? "lime" : "violet"}>{ad.condition}</CategoryPill>
              <CategoryPill tone="dark">{ad.brandFa}</CategoryPill>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-ink/[0.07] bg-white p-6">
            <h1 className="text-2xl font-black leading-snug sm:text-3xl">{ad.title}</h1>
            <p className="mt-2 text-sm text-ink/50">{ad.faModel}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { label: "وضعیت", value: ad.condition },
                { label: "استان / شهر", value: ad.city },
                { label: "حافظه", value: ad.storage ?? "—" },
                { label: "رنگ", value: ad.color ?? "—" },
                { label: "به‌روزرسانی", value: ad.updated },
                { label: "فروشنده", value: ad.seller },
              ].map((r) => (
                <div key={r.label} className="flex items-center justify-between rounded-2xl bg-paper px-4 py-3">
                  <span className="text-meta text-ink/45">{r.label}</span>
                  <span className="text-small font-bold">{r.value}</span>
                </div>
              ))}
            </div>

            {ad.note && (
              <div className="mt-5">
                <p className="mb-2 text-meta font-bold text-ink/45">توضیحات فروشنده</p>
                <p className="rounded-2xl bg-paper p-4 text-body leading-8 text-ink/75">{ad.note}</p>
              </div>
            )}
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-28 space-y-4">
            <div className="rounded-3xl bg-ink p-6 text-white">
              <p className="text-meta text-white/45">قیمت فروشنده</p>
              <p className="num mt-2 text-2xl font-black text-accent-300 sm:text-3xl">
                {ad.price ? formatToman(ad.price) : "توافقی"}
              </p>
              <div className="mt-5 space-y-3 border-t border-white/10 pt-5 text-small text-white/70">
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-accent-300" />
                  {ad.city}
                </p>
                <p className="flex items-center gap-2">
                  <User className="h-4 w-4 text-accent-300" />
                  فروشنده: {ad.seller}
                </p>
                <p className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-accent-300" />
                  آخرین به‌روزرسانی: {ad.updated}
                </p>
              </div>
              <button
                type="button"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-accent py-3.5 text-sm font-black text-white transition-transform hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4" />
                تماس با فروشنده
              </button>
              {ad.specsSlug && (
                <Link
                  href={`/phones/${ad.specsSlug}`}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 py-3.5 text-small font-bold text-white transition-colors hover:border-accent-300 hover:text-accent-300"
                >
                  <Smartphone className="h-4 w-4" />
                  مشخصات کامل این گوشی
                </Link>
              )}
            </div>

            <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5 text-meta leading-7 text-amber-900">
              <p className="mb-1.5 flex items-center gap-2 font-black">
                <ShieldCheck className="h-4 w-4" />
                نکات ایمنی معامله
              </p>
              <p>
                پیش از خرید، اصالت دستگاه و سلامت باتری را بررسی کنید. از پرداخت بیعانه به افراد ناشناس خودداری کنید و
                معامله را در مکان‌های عمومی انجام دهید.
              </p>
            </div>

            {ad.seller !== "کاربر" && (
              <Link
                href="/shops"
                className="flex items-center justify-between rounded-3xl border border-ink/[0.07] bg-white p-5 transition-colors hover:border-ink"
              >
                <span className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-accent-300">
                    <Store className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-small font-extrabold">{ad.seller}</span>
                    <span className="block text-cap text-ink/45">مشاهده فروشگاه در فهرست فعالان موبایل</span>
                  </span>
                </span>
                <ArrowLeft className="h-4 w-4 text-ink/30" />
              </Link>
            )}
          </div>
        </aside>
      </div>

      <section className="mt-12 sm:mt-16">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-black sm:text-2xl">آگهی‌های مشابه</h2>
          <Link href="/used-phones" className="text-meta font-bold text-accent-600 hover:text-ink">
            همه آگهی‌ها
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {similar.map((u) => (
            <Link
              key={u.id}
              href={`/used-phones/${u.id}`}
              className="card-hover group rounded-3xl border border-ink/[0.07] bg-white p-5"
            >
              <div className="flex items-center gap-2">
                <CategoryPill tone={u.condition === "نو" ? "lime" : "violet"}>{u.condition}</CategoryPill>
                <span className="text-cap text-ink/45">{u.city}</span>
              </div>
              <p className="mt-3 text-body font-extrabold transition-colors group-hover:text-accent-600">{u.title}</p>
              <p className="num mt-2 text-small font-black text-accent-600">{u.price ? formatToman(u.price) : "توافقی"}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
