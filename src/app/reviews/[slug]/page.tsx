import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Check, User, X } from "lucide-react";
import { reviews } from "@/lib/data";
import { Breadcrumb, CategoryPill, ReviewCard, ScoreRing } from "@/components/ui";
import { toFa } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return reviews.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const review = reviews.find((r) => r.slug === slug);
  if (!review) return { title: "بررسی پیدا نشد" };
  return { title: review.title, description: review.excerpt };
}

export default async function ReviewDetailPage({ params }: Params) {
  const { slug } = await params;
  const review = reviews.find((r) => r.slug === slug);
  if (!review) notFound();

  const related = reviews.filter((r) => r.slug !== review.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
      <Breadcrumb
        items={[
          { label: "خانه", href: "/" },
          { label: "بررسی‌های تخصصی", href: "/reviews" },
          { label: review.product },
        ]}
      />

      <div className="relative overflow-hidden rounded-[2rem] bg-ink p-5 text-white sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute inset-0 grid-pattern opacity-60" />
        <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-accent/35 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="relative mx-auto w-full max-w-md lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-linear-to-br from-white via-paper to-accent-soft">
              <Image
                src={review.image}
                alt={review.title}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-contain p-8"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <CategoryPill tone="lime">بررسی تخصصی</CategoryPill>
              <span className="rounded-full bg-white/10 px-3 py-1 text-cap text-white/70">{review.brandFa}</span>
            </div>
            <h1 className="text-balance text-[clamp(1.4rem,1.05rem+1.6vw,2.125rem)] font-black leading-[1.7] sm:leading-[1.55]">
              {review.title}
            </h1>
            <p className="mt-4 text-sm leading-8 text-white/60">{review.excerpt}</p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-3">
                <ScoreRing score={review.score} />
                <div>
                  <p className="text-cap text-white/45">امتیاز نهایی از ۱۰</p>
                  <p className="text-sm font-bold text-accent-300">توصیه می‌شود</p>
                </div>
              </div>
              <span className="hidden h-10 w-px bg-white/10 sm:block" />
              <div className="flex flex-col gap-1 text-meta text-white/55">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5" />
                  {review.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {review.date}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <article className="lg:col-span-8">
          <div className="space-y-5 text-body-lg leading-[2.1] text-ink/80">
            {review.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-5">
              <h2 className="mb-4 flex items-center gap-2 text-sm font-black text-emerald-800">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-emerald-600 text-white">
                  <Check className="h-4 w-4" />
                </span>
                نقاط قوت
              </h2>
              <ul className="space-y-2.5">
                {review.pros.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-small leading-6 text-ink/75">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-rose-200 bg-rose-50/60 p-5">
              <h2 className="mb-4 flex items-center gap-2 text-sm font-black text-rose-800">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-rose-500 text-white">
                  <X className="h-4 w-4" />
                </span>
                نقاط ضعف
              </h2>
              <ul className="space-y-2.5">
                {review.cons.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-small leading-6 text-ink/75">
                    <X className="mt-1 h-3.5 w-3.5 shrink-0 text-rose-500" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 rounded-3xl bg-ink p-6 text-white">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-base font-black">می‌خواهید قیمت {review.product} را ببینید؟</p>
                <p className="mt-1 text-meta text-white/55">قیمت فروشگاه‌های معتبر و مشخصات کامل محصول</p>
              </div>
              <div className="flex gap-2">
                <Link
                  href="/prices"
                  className="rounded-full bg-accent px-5 py-2.5 text-small font-black text-white"
                >
                  جدول قیمت‌ها
                </Link>
                <Link
                  href="/phones"
                  className="rounded-full border border-white/20 px-5 py-2.5 text-small font-bold text-white hover:border-accent-300 hover:text-accent-300"
                >
                  مشخصات محصولات
                </Link>
              </div>
            </div>
          </div>
        </article>

        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28 rounded-3xl border border-ink/[0.07] bg-white p-5">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-black">
              <span className="h-4 w-1 rounded-full bg-brand" />
              بررسی‌های دیگر
            </h2>
            <div className="space-y-4">
              {related.map((r) => (
                <Link key={r.slug} href={`/reviews/${r.slug}`} className="group flex gap-3">
                  <span className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-accent-soft">
                    <Image src={r.image} alt={r.title} width={64} height={64} className="h-full w-full object-contain p-1" />
                  </span>
                  <span className="min-w-0">
                    <span className="num block text-cap font-bold text-accent-600">امتیاز {toFa(r.score.toFixed(1))}</span>
                    <span className="mt-0.5 line-clamp-2 text-small font-bold leading-6 transition-colors group-hover:text-accent-600">
                      {r.title}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
            <Link
              href="/reviews"
              className="mt-5 flex items-center justify-center gap-1.5 rounded-2xl bg-paper py-3 text-meta font-bold transition-colors hover:bg-ink hover:text-accent-300"
            >
              همه بررسی‌ها
              <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>
      </div>

      <section className="mt-12 sm:mt-16">
        <h2 className="mb-6 text-xl font-black sm:text-2xl">بررسی‌های مرتبط</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => (
            <ReviewCard key={r.slug} review={r} />
          ))}
        </div>
      </section>
    </div>
  );
}
