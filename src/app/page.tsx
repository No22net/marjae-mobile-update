import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowLeftRight,
  BadgePlus,
  CalendarDays,
  Clock,
  Flame,
  MapPin,
  Phone,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Star,
  Tags,
  TrendingUp,
  Users,
} from "lucide-react";
import { brands, news, phones, reviews, shops, simCards, usedPhones, videos } from "@/lib/data";
import { formatNumber, formatToman, toFa } from "@/lib/utils";
import { CategoryPill, NewsCard, PhoneMiniCard, ReviewCard, SectionHeader, VideoCard } from "@/components/ui";

const tools = [
  { href: "/prices", title: "قیمت گوشی‌ها", desc: "مقایسه قیمت بین فروشگاه‌ها", icon: Tags },
  { href: "/compare", title: "مقایسه گوشی‌ها", desc: "دو گوشی را رو در رو بسنجید", icon: ArrowLeftRight },
  { href: "/phones", title: "موبایل‌یاب", desc: "مشخصات کامل ۱۶ محصول", icon: ScanSearch },
  { href: "/used-phones", title: "درج آگهی فروش", desc: "رایگان گوشی خود را بفروشید", icon: BadgePlus },
];

export default function HomePage() {
  const hero = news.find((n) => n.slug === "introducing-xiaomi-18")!;
  const sideNews = news.filter((n) => n.id === 6599 || n.id === 6600);
  const latestNews = news.filter((n) => n.id !== hero.id && !sideNews.some((s) => s.id === n.id)).slice(0, 6);
  const topPhones = [...phones].sort((a, b) => b.views - a.views).slice(0, 6);
  const tickerPhones = [...phones].slice(0, 10);
  const topReviews = reviews.slice(0, 3);
  const topVideos = videos.slice(0, 4);
  const topShops = [...shops].sort((a, b) => b.phones - a.phones).slice(0, 4);
  const marketPhones = usedPhones.filter((u) => u.price).slice(0, 4);
  const marketSims = simCards.filter((s) => s.price).slice(0, 4);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-40 -top-24 h-[420px] w-[420px] rounded-full bg-lime/35 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-40 h-[360px] w-[360px] rounded-full bg-violet/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:pt-10">
          <div className="grid gap-4 lg:grid-cols-12">
            {/* featured */}
            <article className="group relative flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[2rem] bg-ink p-6 text-white sm:min-h-[520px] sm:p-9 lg:col-span-7">
              <Image
                src={hero.image}
                alt={hero.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover opacity-55 transition-transform duration-[1200ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/20" />
              <div className="absolute inset-0 grid-pattern opacity-60" />

              <div className="relative">
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <CategoryPill tone="lime">پرونده ویژه</CategoryPill>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] text-white/75">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {hero.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] text-white/75">
                    <Clock className="h-3.5 w-3.5" />
                    {toFa(hero.readTime)} دقیقه مطالعه
                  </span>
                </div>
                <h1 className="text-balance max-w-2xl text-[24px] font-black leading-[1.6] sm:text-[34px] sm:leading-[1.55]">
                  {hero.title}
                </h1>
                <p className="mt-4 hidden max-w-xl text-sm leading-7 text-white/65 sm:block">{hero.excerpt}</p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/news/${hero.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-black text-ink shadow-lime transition-transform hover:-translate-y-0.5"
                  >
                    خواندن گزارش کامل
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/phones/xiaomi-18"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white transition-colors hover:border-lime hover:text-lime"
                  >
                    مشخصات شیائومی ۱۸
                  </Link>
                </div>
              </div>
            </article>

            {/* side */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              {sideNews.map((n) => (
                <Link
                  key={n.id}
                  href={`/news/${n.slug}`}
                  className="card-hover group flex flex-1 items-stretch gap-4 rounded-3xl border border-ink/[0.07] bg-white p-4"
                >
                  <span className="relative block h-full min-h-[120px] w-[110px] shrink-0 overflow-hidden rounded-2xl bg-ink/5 sm:w-[150px]">
                    <Image src={n.image} alt={n.title} fill sizes="150px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </span>
                  <span className="flex flex-1 flex-col py-1">
                    <span className="mb-2 flex items-center gap-2">
                      <CategoryPill tone="violet">{n.category}</CategoryPill>
                      <span className="text-[11px] text-ink/40">{n.date}</span>
                    </span>
                    <span className="text-balance text-[15px] font-extrabold leading-7 text-ink transition-colors group-hover:text-violet sm:text-base">
                      {n.title}
                    </span>
                    <span className="mt-auto hidden pt-2 text-[12.5px] leading-6 text-ink/50 sm:line-clamp-2">{n.excerpt}</span>
                  </span>
                </Link>
              ))}

              {/* market pulse */}
              <div className="relative overflow-hidden rounded-3xl bg-lime p-5">
                <div className="pointer-events-none absolute -left-8 -top-8 h-32 w-32 rounded-full bg-white/30 blur-2xl" />
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-black text-ink">
                    <TrendingUp className="h-4 w-4" />
                    نبض بازار امروز
                  </div>
                  <Link href="/prices" className="inline-flex items-center gap-1 text-xs font-bold text-ink/70 hover:text-ink">
                    همه قیمت‌ها
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="relative mt-4 space-y-2.5">
                  {topPhones.slice(0, 3).map((p, i) => (
                    <Link
                      key={p.slug}
                      href={`/phones/${p.slug}`}
                      className="flex items-center justify-between gap-3 rounded-2xl bg-ink/[0.06] px-3.5 py-2.5 transition-colors hover:bg-ink hover:text-lime"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span className="num grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-[11px] font-black text-lime">
                          {toFa(i + 1)}
                        </span>
                        <span className="truncate text-[13px] font-bold">{p.faName}</span>
                      </span>
                      <span className="num shrink-0 text-[12.5px] font-black">{formatToman(p.price)}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* tools */}
          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {tools.map((t) => {
              const Icon = t.icon;
              return (
                <Link
                  key={t.href}
                  href={t.href}
                  className="card-hover group flex items-center gap-3.5 rounded-3xl border border-ink/[0.07] bg-white p-4 sm:p-5"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-lime transition-colors group-hover:bg-violet group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] font-extrabold text-ink">{t.title}</span>
                    <span className="mt-0.5 hidden text-[11.5px] text-ink/50 sm:block">{t.desc}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= LATEST NEWS ================= */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <SectionHeader
          eyebrow="اخبار و خواندنی‌ها"
          title="تازه‌ترین اخبار دنیای موبایل"
          description="گزارش‌های لحظه‌ای از رونمایی محصولات، شایعات و تحلیل‌های بازار موبایل"
          href="/news"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {latestNews.map((n) => (
            <NewsCard key={n.id} article={n} />
          ))}
        </div>
      </section>

      {/* ================= PRICES ================= */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-white sm:rounded-[2.5rem] sm:p-10">
          <div className="pointer-events-none absolute inset-0 grid-pattern opacity-70" />
          <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-violet/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-lime/15 blur-3xl" />

          <div className="relative">
            <SectionHeader
              light
              eyebrow="بازار لحظه‌ای"
              title="آخرین قیمت گوشی‌های موبایل"
              description="قیمت‌های امروز فروشگاه‌های معتبر سراسر کشور؛ شفاف و به‌روز"
              href="/prices"
              hrefLabel="جدول کامل قیمت‌ها"
            />

            {/* ticker */}
            <div className="fade-mask-x relative mb-7 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] py-3">
              <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
                {[...tickerPhones, ...tickerPhones].map((p, i) => (
                  <span key={i} className="flex items-center gap-2 text-[12.5px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                    <span className="text-white/55">{p.brandFa}</span>
                    <span className="font-bold text-white">{p.name}</span>
                    <span className="num font-black text-lime">{formatToman(p.price)}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {topPhones.map((p) => (
                <PhoneMiniCard key={p.slug} phone={p} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= REVIEWS ================= */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <SectionHeader
          eyebrow="بررسی تخصصی"
          title="جدیدترین بررسی‌های تخصصی"
          description="آزمایش دقیق پرچمداران و میان‌ردههای بازار با امتیاز و جزئیات کامل"
          href="/reviews"
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {topReviews.map((r) => (
            <ReviewCard key={r.slug} review={r} />
          ))}
        </div>
      </section>

      {/* ================= MARKET: USED PHONES + SIMCARDS ================= */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <SectionHeader
          eyebrow="بازار کاربران"
          title="خرید و فروش مستقیم بین کاربران"
          description="آگهی‌های رایگان فروش گوشی و سیم‌کارت؛ بدون واسطه"
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {/* used phones */}
          <div className="rounded-3xl border border-ink/[0.07] bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-soft text-violet">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-black">آگهی فروش گوشی</h3>
                  <p className="text-[11.5px] text-ink/45">آخرین آگهی‌های ثبت‌شده کاربران</p>
                </div>
              </div>
              <Link href="/used-phones" className="text-xs font-bold text-violet hover:text-ink">
                همه آگهی‌ها
              </Link>
            </div>
            <div className="divide-y divide-ink/5">
              {marketPhones.map((u) => (
                <Link
                  key={u.id}
                  href={`/used-phones/${u.id}`}
                  className="group flex items-center justify-between gap-3 py-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-bold text-ink transition-colors group-hover:text-violet">
                      {u.title}
                    </p>
                    <p className="mt-1 flex items-center gap-2 text-[11px] text-ink/45">
                      <span className={u.condition === "نو" ? "text-emerald-600" : "text-amber-600"}>{u.condition}</span>
                      <span className="h-1 w-1 rounded-full bg-ink/20" />
                      <MapPin className="h-3 w-3" />
                      {u.city}
                      <span className="h-1 w-1 rounded-full bg-ink/20" />
                      {u.updated}
                    </p>
                  </div>
                  <span className="num shrink-0 text-[13px] font-black text-violet">{formatToman(u.price!)}</span>
                </Link>
              ))}
            </div>
            <Link
              href="/used-phones"
              className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-ink py-3 text-[13px] font-bold text-lime transition-colors hover:bg-ink-700"
            >
              <BadgePlus className="h-4 w-4" />
              درج رایگان آگهی فروش گوشی
            </Link>
          </div>

          {/* simcards */}
          <div className="rounded-3xl border border-ink/[0.07] bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-lime text-ink">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-black">آگهی فروش سیم‌کارت</h3>
                  <p className="text-[11.5px] text-ink/45">شماره‌های رند و معمولی دائمی و اعتباری</p>
                </div>
              </div>
              <Link href="/simcards" className="text-xs font-bold text-violet hover:text-ink">
                همه آگهی‌ها
              </Link>
            </div>
            <div className="divide-y divide-ink/5">
              {marketSims.map((s) => (
                <Link
                  key={s.id}
                  href={`/simcards/${s.id}`}
                  className="group flex items-center justify-between gap-3 py-3.5"
                >
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 text-[14px] font-black text-ink transition-colors group-hover:text-violet">
                      <span className="num" dir="ltr">
                        {s.prefix} {s.number}
                      </span>
                      {s.special && <CategoryPill tone="lime">رند</CategoryPill>}
                    </p>
                    <p className="mt-1 flex items-center gap-2 text-[11px] text-ink/45">
                      <span>{s.operator}</span>
                      <span className="h-1 w-1 rounded-full bg-ink/20" />
                      <span>{s.status}</span>
                      <span className="h-1 w-1 rounded-full bg-ink/20" />
                      <span>{s.type}</span>
                      <span className="h-1 w-1 rounded-full bg-ink/20" />
                      <MapPin className="h-3 w-3" />
                      {s.city}
                    </p>
                  </div>
                  <span className="num shrink-0 text-[13px] font-black text-violet">
                    {s.price ? formatToman(s.price) : "توافقی"}
                  </span>
                </Link>
              ))}
            </div>
            <Link
              href="/simcards"
              className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-ink/10 py-3 text-[13px] font-bold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-lime"
            >
              <BadgePlus className="h-4 w-4" />
              درج رایگان آگهی فروش سیم‌کارت
            </Link>
          </div>
        </div>
      </section>

      {/* ================= VIDEOS ================= */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <SectionHeader
          eyebrow="ویدئو"
          title="جدیدترین ویدئوها"
          description="بررسی‌های ویدئویی، مقایسه‌ها و آموزش‌های کاربردی دنیای موبایل"
          href="/videos"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topVideos.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      </section>

      {/* ================= SHOPS ================= */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <SectionHeader
          eyebrow="فعالان موبایل"
          title="به‌روزترین فروشگاه‌های موبایل"
          description="فروشگاه‌های معتبر با گوشی‌های موجود و قیمت‌های به‌روز"
          href="/shops"
          hrefLabel="فهرست فروشگاه‌ها"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topShops.map((s) => (
            <Link
              key={s.slug}
              href={`/shops/${s.slug}`}
              className="card-hover group rounded-3xl border border-ink/[0.07] bg-white p-5"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-base font-black text-lime">
                  {s.name.replace("فروشگاه ", "").slice(0, 1)}
                </span>
                <span className="flex items-center gap-1 rounded-full bg-ink/5 px-2.5 py-1 text-[11px] font-bold text-ink/70">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  <span className="num">{toFa(s.rating.toFixed(1))}</span>
                </span>
              </div>
              <h3 className="mt-4 text-[15px] font-extrabold text-ink transition-colors group-hover:text-violet">{s.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-[12px] text-ink/45">
                <MapPin className="h-3.5 w-3.5" />
                {s.province}
                <span className="h-1 w-1 rounded-full bg-ink/20" />
                <span className="num">{toFa(s.phones)} گوشی موجود</span>
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {s.tags.slice(0, 2).map((t) => (
                  <span key={t} className="rounded-full bg-paper px-2.5 py-1 text-[10.5px] font-semibold text-ink/60">
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= BRANDS + STATS ================= */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="rounded-[2rem] border border-ink/[0.07] bg-white p-6 sm:p-8 lg:col-span-8">
            <div className="mb-5 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-violet" />
              <h3 className="text-lg font-black">برندهای محبوب بازار ایران</h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {brands.map((b) => (
                <Link
                  key={b.slug}
                  href={`/phones?brand=${b.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-ink/10 bg-paper px-4 py-2.5 text-[13px] font-bold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-lime"
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: b.color }} />
                  {b.fa}
                  <span className="text-[10px] font-medium text-ink/35 group-hover:text-lime/60">{b.en}</span>
                </Link>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-ink/5 pt-6 sm:grid-cols-4">
              <div>
                <p className="num text-2xl font-black sm:text-3xl">{toFa(phones.length)}</p>
                <p className="mt-1 text-xs text-ink/50">محصول با مشخصات کامل</p>
              </div>
              <div>
                <p className="num text-2xl font-black sm:text-3xl">{formatNumber(618)}</p>
                <p className="mt-1 text-xs text-ink/50">قیمت فعال در بازار</p>
              </div>
              <div>
                <p className="num text-2xl font-black sm:text-3xl">{formatNumber(265)}</p>
                <p className="mt-1 text-xs text-ink/50">فروشگاه عضو</p>
              </div>
              <div>
                <p className="num text-2xl font-black sm:text-3xl">{formatNumber(6046)}</p>
                <p className="mt-1 text-xs text-ink/50">خبر منتشرشده</p>
              </div>
            </div>
          </div>

          <div className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-violet p-6 text-white sm:p-8 lg:col-span-4">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lime/30 blur-2xl" />
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">
                <Flame className="h-3.5 w-3.5 text-lime" />
                پیشنهاد ویژه
              </span>
              <h3 className="mt-4 text-balance text-2xl font-black leading-[1.6]">
                گوشی خود را رایگان بفروشید
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/70">
                آگهی فروش گوشی یا سیم‌کارت خود را در چند ثانیه ثبت کنید و مستقیم با خریدار تماس بگیرید.
              </p>
            </div>
            <div className="relative mt-6 flex flex-wrap gap-2.5">
              <Link
                href="/used-phones"
                className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-3 text-[13px] font-black text-ink transition-transform hover:-translate-y-0.5"
              >
                ثبت آگهی فروش
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <Link
                href="/simcards"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-[13px] font-bold text-white transition-colors hover:border-lime hover:text-lime"
              >
                سیم‌کارت‌ها
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
