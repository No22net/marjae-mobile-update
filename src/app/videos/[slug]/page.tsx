import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, Eye } from "lucide-react";
import { videos } from "@/lib/data";
import { Breadcrumb, CategoryPill, VideoCard } from "@/components/ui";
import { formatNumber } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

const YOUTUBE_IDS: Record<number, string> = {
  6237: "P3272wSdbXM",
  6220: "0CzRvj5csZc",
  6107: "Sti-nw13z3g",
  6068: "QbtjxwuGu78",
};

export function generateStaticParams() {
  return videos.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const video = videos.find((v) => v.slug === slug);
  if (!video) return { title: "ویدئو پیدا نشد" };
  return { title: video.title, description: video.excerpt };
}

export default async function VideoDetailPage({ params }: Params) {
  const { slug } = await params;
  const video = videos.find((v) => v.slug === slug);
  if (!video) notFound();

  const related = videos.filter((v) => v.id !== video.id).slice(0, 4);
  const yt = YOUTUBE_IDS[video.id];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
      <Breadcrumb
        items={[
          { label: "خانه", href: "/" },
          { label: "ویدئوها", href: "/videos" },
          { label: video.category },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="relative aspect-video overflow-hidden rounded-[2rem] bg-ink">
            {yt ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${yt}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            ) : (
              <>
                <Image src={video.image} alt={video.title} fill priority sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover opacity-80" />
                <div className="absolute inset-0 grid place-items-center bg-ink/40">
                  <span className="grid h-20 w-20 place-items-center rounded-full bg-lime text-ink shadow-lime">
                    <svg viewBox="0 0 24 24" className="h-8 w-8 rotate-180" fill="currentColor" aria-hidden>
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <CategoryPill tone="lime">{video.category}</CategoryPill>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] text-ink/60">
              <CalendarDays className="h-3.5 w-3.5" />
              {video.date}
            </span>
            <span className="num inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] text-ink/60">
              <Clock className="h-3.5 w-3.5" />
              {video.duration}
            </span>
            <span className="num inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] text-ink/60">
              <Eye className="h-3.5 w-3.5" />
              {formatNumber(video.views)} بازدید
            </span>
          </div>

          <h1 className="text-balance mt-4 text-[24px] font-black leading-[1.6] sm:text-[32px] sm:leading-[1.55]">
            {video.title}
          </h1>
          <p className="mt-4 text-[15px] leading-8 text-ink/65">{video.excerpt}</p>

          <div className="mt-6 rounded-3xl bg-lime p-5">
            <p className="text-sm font-black">این ویدئو را در کانال یوتیوب ما ببینید</p>
            <p className="mt-1.5 text-xs leading-6 text-ink/65">
              ویدئوهای مرجع موبایل ایران با کیفیت بالا و به‌صورت رایگان منتشر می‌شوند.
            </p>
            <Link
              href="/videos"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-xs font-bold text-lime"
            >
              ویدئوهای بیشتر
              <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-28 rounded-3xl border border-ink/[0.07] bg-white p-5">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-black">
              <span className="h-4 w-1 rounded-full bg-lime" />
              ویدئوهای پیشنهادی
            </h2>
            <div className="space-y-4">
              {related.map((v) => (
                <Link key={v.id} href={`/videos/${v.slug}`} className="group flex gap-3">
                  <span className="relative block h-[68px] w-[110px] shrink-0 overflow-hidden rounded-xl bg-ink">
                    <Image src={v.image} alt={v.title} fill sizes="110px" className="object-cover transition-transform group-hover:scale-105" />
                    <span className="num absolute bottom-1 left-1 rounded bg-ink/80 px-1.5 py-0.5 text-[9.5px] text-white">{v.duration}</span>
                  </span>
                  <span className="min-w-0">
                    <span className="line-clamp-2 text-[12px] font-bold leading-6 transition-colors group-hover:text-violet">
                      {v.title}
                    </span>
                    <span className="mt-1 block text-[10.5px] text-ink/40">{v.date}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-16">
        <h2 className="mb-6 text-xl font-black sm:text-2xl">ویدئوهای مشابه</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      </section>
    </div>
  );
}
