import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, CalendarDays, MapPin, Phone, ShieldCheck, Signal, User } from "lucide-react";
import { simCards } from "@/lib/data";
import { Breadcrumb, CategoryPill } from "@/components/ui";
import { formatToman } from "@/lib/utils";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return simCards.map((s) => ({ id: String(s.id) }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const sim = simCards.find((s) => s.id === Number(id));
  if (!sim) return { title: "آگهی پیدا نشد" };
  return {
    title: `سیم‌کارت ${sim.operator} ${sim.prefix} ${sim.number}`,
    description: `آگهی فروش سیم‌کارت ${sim.operator} ${sim.prefix} ${sim.number} — ${sim.type} ${sim.status}`,
  };
}

export default async function SimcardDetailPage({ params }: Params) {
  const { id } = await params;
  const sim = simCards.find((s) => s.id === Number(id));
  if (!sim) notFound();

  const similar = simCards.filter((s) => s.id !== sim.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
      <Breadcrumb
        items={[
          { label: "خانه", href: "/" },
          { label: "سیم‌کارت‌های فروشی کاربران", href: "/simcards" },
          { label: `${sim.operator} ${sim.prefix} ${sim.number}` },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-white sm:p-9">
            <div className="pointer-events-none absolute inset-0 grid-pattern opacity-60" />
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-accent/35 blur-3xl" />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-2">
                <CategoryPill tone="lime">{sim.operator}</CategoryPill>
                {sim.special && <CategoryPill tone="violet">شماره رند</CategoryPill>}
                <span className="rounded-full bg-white/10 px-3 py-1 text-cap text-white/70">{sim.status}</span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-cap text-white/70">{sim.type}</span>
              </div>
              <p className="mt-6 text-meta text-white/45">شماره سیم‌کارت</p>
              <p className="num mt-2 text-[clamp(1.75rem,7vw,3rem)] font-black tracking-wider text-accent-300 sm:text-5xl" dir="ltr">
                {sim.prefix} {sim.number}
              </p>
              <div className="mt-7 flex flex-wrap items-end gap-x-6 gap-y-2">
                <div>
                  <p className="text-meta text-white/45">قیمت فروشنده</p>
                  <p className="num mt-1 text-2xl font-black sm:text-3xl">
                    {sim.price ? formatToman(sim.price) : "توافقی"}
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 text-meta text-white/60">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-accent-300" />
                    {sim.city}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-accent-300" />
                    {sim.updated}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-ink/[0.07] bg-white p-6">
            <h1 className="text-xl font-black sm:text-2xl">
              آگهی فروش سیم‌کارت {sim.operator} {sim.type}
            </h1>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                { label: "اپراتور", value: sim.operator },
                { label: "وضعیت", value: sim.status },
                { label: "نوع خط", value: sim.type },
                { label: "ویژگی", value: sim.special ? "رند" : "معمولی" },
                { label: "استان", value: sim.city },
                { label: "آخرین به‌روزرسانی", value: sim.updated },
              ].map((r) => (
                <div key={r.label} className="flex items-center justify-between rounded-2xl bg-paper px-4 py-3">
                  <span className="text-meta text-ink/45">{r.label}</span>
                  <span className="text-small font-bold">{r.value}</span>
                </div>
              ))}
            </div>
            {sim.note && (
              <div className="mt-5">
                <p className="mb-2 text-meta font-bold text-ink/45">توضیحات فروشنده</p>
                <p className="rounded-2xl bg-paper p-4 text-body leading-8 text-ink/75">{sim.note}</p>
              </div>
            )}
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-28 space-y-4">
            <div className="rounded-3xl border border-ink/[0.07] bg-white p-6">
              <h2 className="mb-4 flex items-center gap-2 text-sm font-black">
                <span className="h-4 w-1 rounded-full bg-brand" />
                اطلاعات تماس فروشنده
              </h2>
              <div className="space-y-3 text-small">
                <p className="flex items-center gap-2.5 text-ink/70">
                  <User className="h-4 w-4 text-accent-600" />
                  {sim.seller}
                </p>
                <p className="num flex items-center gap-2.5 font-bold text-ink" dir="ltr">
                  <Phone className="h-4 w-4 text-accent-600" />
                  {sim.phone}
                </p>
                <p className="flex items-center gap-2.5 text-ink/70">
                  <Signal className="h-4 w-4 text-accent-600" />
                  {sim.operator}
                </p>
              </div>
              <button
                type="button"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-ink py-3.5 text-sm font-black text-accent-300 transition-transform hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4" />
                تماس با فروشنده
              </button>
              <p className="mt-3 flex items-start gap-2 text-cap leading-6 text-ink/45">
                <BadgeCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-600" />
                مرجع موبایل ایران تنها ارائه‌کننده اطلاعات آگهی‌هاست و در معامله مسئولیتی ندارد.
              </p>
            </div>

            <div className="rounded-3xl bg-brand p-5 text-meta leading-7 text-white/75">
              <p className="mb-1.5 flex items-center gap-2 text-sm font-black text-ink">
                <ShieldCheck className="h-4 w-4" />
                قبل از خرید مطمئن شوید
              </p>
              <p>
                شماره خط را استعلام کنید، از عدم بدهی و رجیستری بودن خط مطمئن شوید و انتقال مالکیت را از طریق سامانه همتا
                انجام دهید.
              </p>
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-12 sm:mt-16">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-black sm:text-2xl">آگهی‌های مشابه</h2>
          <Link href="/simcards" className="text-meta font-bold text-accent-600 hover:text-ink">
            همه آگهی‌ها
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {similar.map((s) => (
            <Link
              key={s.id}
              href={`/simcards/${s.id}`}
              className="card-hover group rounded-3xl border border-ink/[0.07] bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-cap font-bold text-accent-600">{s.operator}</span>
                {s.special && <CategoryPill tone="lime">رند</CategoryPill>}
              </div>
              <p className="num mt-2 text-lg font-black" dir="ltr">
                {s.prefix} {s.number}
              </p>
              <p className="num mt-2 text-small font-black text-accent-600">{s.price ? formatToman(s.price) : "توافقی"}</p>
              <p className="mt-1 text-cap text-ink/45">{s.city} · {s.type}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
