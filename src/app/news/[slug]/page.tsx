import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, Tag, User } from "lucide-react";
import { news } from "@/lib/data";
import { Breadcrumb, CategoryPill, NewsCard } from "@/components/ui";
import { toFa } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = news.find((n) => n.slug === slug);
  if (!article) return { title: "خبر پیدا نشد" };
  return { title: article.title, description: article.excerpt };
}

export default async function NewsDetailPage({ params }: Params) {
  const { slug } = await params;
  const article = news.find((n) => n.slug === slug);
  if (!article) notFound();

  const related = news.filter((n) => n.id !== article.id).slice(0, 3);
  const latest = news.filter((n) => n.id !== article.id).slice(0, 5);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
      <Breadcrumb
        items={[
          { label: "خانه", href: "/" },
          { label: "اخبار", href: "/news" },
          { label: article.category, href: "/news" },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <article className="lg:col-span-8">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <CategoryPill tone="lime">{article.category}</CategoryPill>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-cap text-ink/60">
              <CalendarDays className="h-3.5 w-3.5" />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-cap text-ink/60">
              <Clock className="h-3.5 w-3.5" />
              {toFa(article.readTime)} دقیقه مطالعه
            </span>
          </div>

          <h1 className="text-balance text-[clamp(1.4rem,1.05rem+1.6vw,2.125rem)] font-black leading-[1.7] sm:leading-[1.55]">
            {article.title}
          </h1>
          <p className="mt-4 text-body-lg leading-8 text-ink/60">{article.excerpt}</p>

          <div className="mt-5 flex items-center gap-3 border-b border-ink/10 pb-6">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-accent-300">
              <User className="h-4 w-4" />
            </span>
            <div>
              <p className="text-small font-bold">{article.author}</p>
              <p className="text-cap text-ink/45">واحد خبر مرجع موبایل ایران</p>
            </div>
          </div>

          <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-3xl bg-ink">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
            />
          </div>

          <div className="mt-8 space-y-5 text-body-lg leading-[2.1] text-ink/80">
            {article.body.map((p, i) => (
              <p key={i} className={i === 0 ? "first-letter:text-2xl first-letter:font-black first-letter:text-accent-600" : ""}>
                {p}
              </p>
            ))}
          </div>

          {article.specs && (
            <div className="mt-8 rounded-3xl bg-ink p-6 text-white">
              <p className="mb-4 text-meta font-bold text-accent-300">نگاه سریع به مشخصات</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {article.specs.map((s, i) => (
                  <div key={i} className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.05] px-4 py-3">
                    <span className="text-small text-white/55">{s.label}</span>
                    <span className="num text-small font-bold text-white" dir="ltr">
                      {s.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1.5 text-meta text-ink/45">
              <Tag className="h-3.5 w-3.5" />
              برچسب‌ها:
            </span>
            {article.tags.map((t) => (
              <span key={t} className="rounded-full border border-ink/10 bg-white px-3 py-1.5 text-meta font-semibold text-ink/65">
                #{t}
              </span>
            ))}
          </div>
        </article>

        {/* sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="lg:sticky lg:top-28 space-y-6">
            <div className="rounded-3xl border border-ink/[0.07] bg-white p-5">
              <h2 className="mb-4 flex items-center gap-2 text-sm font-black">
                <span className="h-4 w-1 rounded-full bg-brand" />
                آخرین اخبار
              </h2>
              <div className="space-y-4">
                {latest.map((n, i) => (
                  <Link key={n.id} href={`/news/${n.slug}`} className="group flex gap-3">
                    <span className="relative h-[62px] w-[74px] shrink-0 overflow-hidden rounded-xl bg-ink/5">
                      <Image src={n.image} alt={n.title} fill sizes="74px" className="object-cover transition-transform group-hover:scale-105" />
                    </span>
                    <span className="min-w-0">
                      <span className="num block text-cap text-ink/40">
                        {toFa(String(i + 1).padStart(2, "0"))} · {n.date}
                      </span>
                      <span className="mt-1 line-clamp-2 text-small font-bold leading-6 text-ink transition-colors group-hover:text-accent-600">
                        {n.title}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                href="/news"
                className="mt-5 flex items-center justify-center gap-1.5 rounded-2xl bg-paper py-3 text-meta font-bold text-ink transition-colors hover:bg-ink hover:text-accent-300"
              >
                همه اخبار
                <ArrowLeft className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="rounded-3xl bg-linear-to-br from-brand to-brand-700 p-5 text-white">
              <p className="text-sm font-black">قیمت گوشی محبوبت را ببین</p>
              <p className="mt-1.5 text-meta leading-6 text-white/70">قیمت روز فروشگاه‌های معتبر را با هم مقایسه کن.</p>
              <Link
                href="/prices"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-meta font-bold text-brand"
              >
                جدول قیمت‌ها
                <ArrowLeft className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* related */}
      <section className="mt-12 sm:mt-16">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-black sm:text-2xl">اخبار مرتبط</h2>
          <Link href="/news" className="text-meta font-bold text-accent-600 hover:text-ink">
            همه اخبار
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((n) => (
            <NewsCard key={n.id} article={n} compact />
          ))}
        </div>
      </section>
    </div>
  );
}
