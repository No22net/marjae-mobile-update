import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ChevronLeft } from "lucide-react";
import type { NewsArticle, Phone, Review, Video } from "@/lib/data";
import { cn, formatNumber, formatToman, toFa } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  description,
  href,
  hrefLabel = "مشاهده همه",
  light,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  hrefLabel?: string;
  light?: boolean;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-7 sm:gap-4">
      <div>
        {eyebrow && (
          <span
            className={cn(
              "mb-2 inline-flex items-center gap-2 text-meta font-bold",
              light ? "text-accent-300" : "text-accent-600"
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {eyebrow}
          </span>
        )}
        <h2
          className={cn(
            "text-balance text-[clamp(1.3rem,1.05rem+1vw,2rem)] font-black leading-snug tracking-tight",
            light ? "text-white" : "text-ink"
          )}
        >
          {title}
        </h2>
        {description && (
          <p className={cn("mt-2 max-w-xl text-sm leading-7", light ? "text-white/55" : "text-ink/55")}>
            {description}
          </p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className={cn(
            "group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-small font-bold transition-colors",
            light
              ? "bg-white/10 text-white hover:bg-accent hover:text-white"
              : "border border-ink/10 bg-white text-ink hover:border-ink hover:bg-ink hover:text-accent-300"
          )}
        >
          {hrefLabel}
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        </Link>
      )}
    </div>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="مسیر صفحه" className="mb-5 flex flex-wrap items-center gap-1.5 text-meta text-ink/50">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <ChevronLeft className="h-3.5 w-3.5 opacity-40" />}
          {item.href ? (
            <Link href={item.href} className="transition-colors hover:text-ink">
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-ink/70">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function CategoryPill({ children, tone = "lime" }: { children: React.ReactNode; tone?: "lime" | "violet" | "dark" | "soft" }) {
  const tones = {
    lime: "bg-brand text-white",
    violet: "bg-accent text-white",
    dark: "bg-ink text-accent-300",
    soft: "bg-ink/5 text-ink/70",
  };
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-cap font-bold leading-none", tones[tone])}>
      {children}
    </span>
  );
}

export function NewsCard({ article, compact = false }: { article: NewsArticle; compact?: boolean }) {
  return (
    <article className="group card-hover flex h-full flex-col overflow-hidden rounded-3xl border border-ink/[0.07] bg-white">
      <Link href={`/news/${article.slug}`} className="relative block overflow-hidden">
        <div className={cn("relative w-full overflow-hidden bg-ink/5", compact ? "aspect-[16/9]" : "aspect-[16/10]")}>
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink/50 via-transparent to-transparent opacity-70" />
          <div className="absolute right-3 top-3">
            <CategoryPill tone="dark">{article.category}</CategoryPill>
          </div>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-2 flex items-center gap-2 text-cap font-medium text-ink/45">
          <span>{article.date}</span>
          <span className="h-1 w-1 rounded-full bg-ink/20" />
          <span>{toFa(article.readTime)} دقیقه مطالعه</span>
        </div>
        <h3 className="text-balance text-lead font-extrabold leading-8 text-ink transition-colors group-hover:text-accent-600">
          <Link href={`/news/${article.slug}`}>{article.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-small leading-6 text-ink/55">{article.excerpt}</p>
        <Link
          href={`/news/${article.slug}`}
          className="mt-auto inline-flex items-center gap-1.5 pt-4 text-small font-bold text-ink"
        >
          <span className="underline-sweep">ادامه مطلب</span>
          <ArrowLeft className="h-4 w-4 text-accent-600" />
        </Link>
      </div>
    </article>
  );
}

export function ScoreRing({ score, size = "md" }: { score: number; size?: "sm" | "md" }) {
  const pct = Math.min(100, (score / 10) * 100);
  return (
    <span
      className={cn(
        "relative grid shrink-0 place-items-center rounded-full bg-brand font-black text-white",
        size === "md" ? "h-14 w-14 text-lg" : "h-11 w-11 text-sm"
      )}
      style={{ background: `conic-gradient(#2F6FD0 ${pct}%, rgba(255,255,255,.18) 0)` }}
    >
      <span className={cn("grid place-items-center rounded-full bg-ink text-accent-300", size === "md" ? "h-[46px] w-[46px]" : "h-9 w-9")}>
        {toFa(score.toFixed(1))}
      </span>
    </span>
  );
}

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="group card-hover flex h-full flex-col overflow-hidden rounded-3xl border border-ink/[0.07] bg-white">
      <Link href={`/reviews/${review.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-linear-to-br from-accent-soft to-paper">
        <Image
          src={review.image}
          alt={review.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-contain p-6 transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4">
          <span className="flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-cap font-bold text-accent-300">
            امتیاز <span className="num text-sm">{toFa(review.score.toFixed(1))}</span>
          </span>
        </div>
        <div className="absolute bottom-3 right-4">
          <CategoryPill tone="soft">{review.brandFa}</CategoryPill>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-2 text-cap text-ink/45">{review.date}</div>
        <h3 className="text-balance text-lead font-extrabold leading-8 text-ink transition-colors group-hover:text-accent-600">
          <Link href={`/reviews/${review.slug}`}>{review.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-small leading-6 text-ink/55">{review.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-meta text-ink/45">{review.author}</span>
          <Link
            href={`/reviews/${review.slug}`}
            className="inline-flex items-center gap-1.5 text-small font-bold text-ink"
          >
            <span className="underline-sweep">مطالعه بررسی</span>
            <ArrowLeft className="h-4 w-4 text-accent-600" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function VideoCard({ video }: { video: Video }) {
  return (
    <article className="group card-hover overflow-hidden rounded-3xl border border-ink/[0.07] bg-white">
      <Link href={`/videos/${video.slug}`} className="relative block aspect-video overflow-hidden bg-ink">
        <Image
          src={video.image}
          alt={video.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-transparent" />
        <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-brand shadow-lift transition-transform duration-300 group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="h-5 w-5 rotate-180" fill="currentColor" aria-hidden>
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <span className="num absolute bottom-3 left-3 rounded-lg bg-ink/80 px-2 py-1 text-cap font-bold text-white">
          {video.duration}
        </span>
        <span className="absolute bottom-3 right-3">
          <CategoryPill tone="lime">{video.category}</CategoryPill>
        </span>
      </Link>
      <div className="p-4">
        <h3 className="text-balance text-body-lg font-extrabold leading-7 text-ink transition-colors group-hover:text-accent-600">
          <Link href={`/videos/${video.slug}`}>{video.title}</Link>
        </h3>
        <div className="mt-2 flex items-center justify-between text-cap text-ink/45">
          <span>{video.date}</span>
          <span className="num">{formatNumber(video.views)} بازدید</span>
        </div>
      </div>
    </article>
  );
}

export function PhoneMiniCard({ phone }: { phone: Phone }) {
  return (
    <Link
      href={`/phones/${phone.slug}`}
      className="group flex items-center gap-2.5 rounded-3xl border border-white/10 bg-white/[0.04] p-3 transition-colors hover:border-accent-300/40 hover:bg-white/[0.07] sm:gap-4 sm:p-4"
    >
      <span className="relative grid h-16 w-12 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white/95 p-1.5 sm:h-[76px] sm:w-[62px]">
        <Image src={phone.image} alt={phone.name} width={54} height={68} className="h-full w-full object-contain" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-cap text-white/45">{phone.brandFa}</span>
        <span className="block truncate text-sm font-extrabold text-white">{phone.faName}</span>
        <span className="num mt-1 block text-cap font-bold text-accent-300 sm:text-small">{formatToman(phone.price)}</span>
      </span>
      <span className="hidden h-9 w-9 shrink-0 place-items-center rounded-full bg-white/5 text-white/60 transition-colors group-hover:bg-accent group-hover:text-white sm:grid">
        <ArrowLeft className="h-4 w-4" />
      </span>
    </Link>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="num text-2xl font-black text-ink sm:text-3xl">{value}</p>
      <p className="mt-1 text-meta text-ink/50">{label}</p>
    </div>
  );
}
