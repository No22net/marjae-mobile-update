# مرجع موبایل ایران — نسخه بازطراحی‌شده با Next.js

بازطراحی کامل و مدرن فرانت‌اند سایت [mobile.ir](https://www.mobile.ir/) با **Next.js 16 (App Router)**، **React 19**، **TypeScript 6** و **Tailwind CSS 4**. طراحی از صفر، کاملاً راست‌به‌چپ (RTL)، واکنش‌گرا (Mobile-First) و آماده اجرا روی **Docker** است.

> این پروژه یک بازطراحی مستقل و آموزشی است؛ داده‌های متنی و تصاویر نمونه از صفحات عمومی سایت اصلی برداشت شده‌اند و هیچ ارتباط رسمی با mobile.ir ندارد.

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)

---

## نماهایی از پروژه

### دسکتاپ

![صفحه اصلی — نسخه دسکتاپ](screenshots/home-desktop.png)

| اخبار | گوشی‌ها |
| --- | --- |
| ![اخبار](screenshots/news-desktop.png) | ![گوشی‌ها](screenshots/phones-desktop.png) |

| صفحه محصول | جدول قیمت‌ها |
| --- | --- |
| ![مشخصات محصول](screenshots/phone-detail-desktop.png) | ![قیمت‌ها](screenshots/prices-desktop.png) |

| بررسی‌های تخصصی | ویدئوها |
| --- | --- |
| ![بررسی‌ها](screenshots/reviews-desktop.png) | ![ویدئوها](screenshots/videos-desktop.png) |

| فروشگاه‌ها | ابزار مقایسه |
| --- | --- |
| ![فروشگاه‌ها](screenshots/shops-desktop.png) | ![مقایسه](screenshots/compare-desktop.png) |

| بازار کاربران | سیم‌کارت‌ها |
| --- | --- |
| ![گوشی‌های فروشی کاربران](screenshots/used-phones-desktop.png) | ![سیم‌کارت‌ها](screenshots/simcards-desktop.png) |

| جزئیات بررسی | جزئیات خبر |
| --- | --- |
| ![بررسی تخصصی](screenshots/review-detail-desktop.png) | ![خبر](screenshots/article-desktop.png) |

### موبایل (۳۹۰px)

| صفحه اصلی | منوی موبایل | جدول قیمت‌ها |
| --- | --- | --- |
| ![موبایل — صفحه اصلی](screenshots/home-mobile.png) | ![منوی موبایل](screenshots/mobile-menu.png) | ![موبایل — قیمت‌ها](screenshots/prices-mobile.png) |

| صفحه محصول | اخبار | جزئیات خبر |
| --- | --- | --- |
| ![موبایل — محصول](screenshots/phone-detail-mobile.png) | ![موبایل — اخبار](screenshots/news-mobile.png) | ![موبایل — خبر](screenshots/article-mobile.png) |

| گوشی‌ها | بررسی‌ها | مقایسه |
| --- | --- | --- |
| ![موبایل — گوشی‌ها](screenshots/phones-mobile.png) | ![موبایل — بررسی‌ها](screenshots/reviews-mobile.png) | ![موبایل — مقایسه](screenshots/compare-mobile.png) |

اسکرین‌شات کامل صفحه اصلی: [`screenshots/home-full.png`](screenshots/home-full.png) (دسکتاپ) و [`screenshots/home-mobile-full.png`](screenshots/home-mobile-full.png) (موبایل)

---

## چه چیزی ساخته شده است؟

- **هویت بصری آبی mobile.ir**: پالت رنگی بر پایه آبی سرمه‌ای لوگوی اصلی (`#0F3370`) و آبی روشن (`#1B72E8`) همراه با پس‌زمینه آبی‌خاکستری روشن (`#F1F5FB`) و متن سرمه‌ای تیره (`#0B1426`). لوگوی اصلی سایت در هدر و فوتر استفاده شده است.
- **تایپوگرافی سیال (Fluid Typography)**: اندازه فونت‌ها با `clamp()` تعریف شده‌اند و از موبایل ۳۲۰px تا مانیتورهای بزرگ به‌صورت پیوسته بزرگ می‌شوند؛ هیچ متن قابل‌خواندنی کوچک‌تر از ۱۲px نیست.
- **فونت فارسی Vazirmatn** به‌صورت محلی (بدون وابستگی به CDN) با ۶ وزن.
- **کاملاً RTL** با `lang="fa"` و `dir="rtl"` و اعداد فارسی در سراسر رابط.
- **ریسپانسیو کامل و آزموده‌شده**: در عرض‌های ۳۲۰، ۳۶۰، ۳۹۰، ۷۶۸، ۱۰۲۴ و 1440 پیکسل هیچ سرریز افقی وجود ندارد. هدر چسبان با منوی کشویی، نوار ناوبری پایین (Mobile Dock) با پشتیبانی از `safe-area`، جدول مقایسه دو‌ستونی در موبایل و چیدمان‌های تک‌ستونی/دو‌ستونی متناسب.
- **همه صفحات اصلی سایت** به‌صورت استاتیک تولید می‌شوند (۹۷ صفحه) و بدون بک‌اند کار می‌کنند.
- **جستجوی زنده** در هدر (گوشی‌ها و اخبار) + فیلترها و مرتب‌سازی سمت کلاینت در صفحات اخبار، گوشی‌ها، قیمت‌ها، آگهی‌ها، سیم‌کارت‌ها و فروشگاه‌ها.
- **ابزار مقایسه دو گوشی** با هایلایت تفاوت مشخصات.
- **Docker چندمرحله‌ای** بر پایه خروجی `standalone` نکست با کاربر غیرroot و ایمیج سبک Alpine.

---

## صفحات پروژه

| مسیر | صفحه | امکانات |
| --- | --- | --- |
| `/` | صفحه اصلی | هیرو تحریریه‌ای، نبض بازار، ابزارهای سریع، آخرین اخبار، نوار متحرک قیمت‌ها، بررسی‌ها، بازار کاربران، ویدئوها، فروشگاه‌ها، برندها و آمار |
| `/news` | فهرست اخبار | فیلتر دسته‌بندی، جستجوی زنده |
| `/news/[slug]` | جزئیات خبر | متن کامل، باکس مشخصات سریع، برچسب‌ها، اخبار مرتبط |
| `/phones` | فهرست محصولات | فیلتر برند/دسته (گوشی، تبلت، ساعت)، جستجو، ۵ حالت مرتب‌سازی، پشتیبانی از `?brand=` |
| `/phones/[slug]` | مشخصات محصول | مشخصات گروه‌بندی‌شده، امتیاز، بازه قیمت، فروشندگان، محصولات مشابه |
| `/prices` | جدول قیمت‌ها | جدول دسکتاپ + کارت موبایل، فیلتر برند، جستجو، مرتب‌سازی قیمت |
| `/reviews` | بررسی‌های تخصصی | کارت‌های بررسی با امتیاز |
| `/reviews/[slug]` | جزئیات بررسی | نقاط قوت/ضعف، امتیاز نهایی، بررسی‌های مرتبط |
| `/videos` | ویدئوها | گرید ویدئوها با مدت‌زمان و بازدید |
| `/videos/[slug]` | جزئیات ویدئو | پخش‌کننده (تعبیه یوتیوب برای ویدئوهای دارای شناسه)، ویدئوهای پیشنهادی |
| `/used-phones` | آگهی‌های گوشی کاربران | فیلتر وضعیت/برند/شهر، جستجو، مرتب‌سازی |
| `/used-phones/[id]` | جزئیات آگهی | مشخصات آگهی، توضیحات فروشنده، نکات ایمنی |
| `/simcards` | آگهی‌های سیم‌کارت | فیلتر اپراتور/نوع، نمایش فقط شماره‌های رند، جستجوی شماره |
| `/simcards/[id]` | جزئیات سیم‌کارت | اطلاعات خط، تماس فروشنده، آگهی‌های مشابه |
| `/shops` | فهرست فروشگاه‌ها | فیلتر استان، جستجو |
| `/shops/[slug]` | پروفایل فروشگاه | آدرس، ساعات کاری، گوشی‌های موجود در فروشگاه |
| `/compare` | مقایسه گوشی‌ها | انتخاب دو محصول، جدول مقایسه (دو‌ستونی در موبایل)، پشتیبانی از `?add=slug` |
| `not-found` | صفحه ۴۰۴ | طراحی اختصاصی |

---

## تکنولوژی‌ها

| بخش | ابزار |
| --- | --- |
| فریم‌ورک | Next.js 16.5 (App Router، Turbopack، `output: "standalone"`) |
| UI | React 19.3، Tailwind CSS 4.3، Lucide Icons 1.x |
| زبان | TypeScript 6.0 (strict)، ESLint 9 (Flat Config) |
| فونت | Vazirmatn (محلی در `public/fonts`) |
| کانتینر | Docker (multi-stage، `node:22-alpine`) |
| داده | فایل‌های TypeScript استاتیک در `src/lib/data` |

---

## اجرای پروژه

### پیش‌نیاز
- Node.js 20.9 یا بالاتر (توصیه: 22)
- npm

### اجرای محلی (توسعه)

```bash
npm install
npm run dev
```

سپس آدرس [http://127.0.0.1:3000](http://127.0.0.1:3000) را باز کنید.

### ساخت و اجرای نسخه تولید

```bash
npm run build
npm run start
```

### بررسی نوع‌ها و لینت

```bash
npm run typecheck
npm run lint
```

---

## اجرا با Docker

### ۱) ساخت و اجرای دستی

```bash
docker build -t marja-mobile:latest .
docker run -d --name marja-mobile -p 3000:3000 --restart unless-stopped marja-mobile:latest
```

### ۲) اجرا با Docker Compose

```bash
docker compose up -d --build
```

سپس سایت روی [http://localhost:3000](http://localhost:3000) در دسترس است.

دستورهای مفید:

```bash
docker logs -f marja-mobile     # مشاهده لاگ‌ها
docker stop marja-mobile        # توقف
docker rm -f marja-mobile       # حذف کانتینر
```

**مشخصات ایمیج:** چندمرحله‌ای (deps → builder → runner)، بر پایه `node:22-alpine`، خروجی `standalone` نکست، اجرا با کاربر غیرroot (`nextjs`) و پورت `3000`.

### تست‌های انجام‌شده

- `npm run typecheck` و `npm run lint` بدون خطا.
- `npm run build` با موفقیت (۹۷ صفحه استاتیک).
- ساخت ایمیج با `docker build` و اجرای کانتینر؛ پاسخ `200 OK` برای تمام مسیرهای اصلی، تصاویر، فونت‌ها و فاوآیکون و `404` برای مسیر نامعتبر.
- بررسی خودکار با مرورگر واقعی (Chrome + Playwright) روی ۱۷ مسیر × ۶ عرض (۳۲۰، ۳۶۰، ۳۹۰، ۷۶۸، ۱۰۲۴، ۱۴۴۰): **۱۰۲ ترکیب صفحه/عرض** بدون سرریز افقی، بدون متن کوچک‌تر از ۱۲px، بدون خطای کنسول و بدون منبع ۴۰۴.
- بررسی تعامل‌ها: جستجوی هدر، فیلتر دسته‌بندی اخبار، فیلتر برند گوشی‌ها، فیلتر برند قیمت‌ها، فیلتر آگهی‌ها، فیلتر سیم‌کارت‌های رند، فیلتر استان فروشگاه‌ها، تغییر انتخاب در مقایسه، منوی کشویی موبایل و صفحه ۴۰۴.

---

## ساختار پروژه

```
marja-mobile/
├─ public/
│  ├─ fonts/                  # Vazirmatn (۶ وزن woff2)
│  ├─ images/
│  │  ├─ articles/            # تصاویر اصلی اخبار (دانلودشده از mobile.ir)
│  │  ├─ news/                # تامبنیل اخبار
│  │  ├─ phones/              # تصاویر گوشی‌ها، تبلت و ساعت
│  │  ├─ reviews/             # تصاویر بررسی‌ها
│  │  ├─ videos/              # کاور ویدئوها
│  │  └─ logo.png
├─ screenshots/               # اسکرین‌شات‌های پروژه (دسکتاپ و موبایل)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx           # چیدمان RTL، هدر، فوتر، داک موبایل، متادیتا
│  │  ├─ page.tsx             # صفحه اصلی
│  │  ├─ globals.css          # فونت‌ها، توکن‌های رنگ/تایپوگرافی (Tailwind v4 @theme) و ابزارها
│  │  ├─ icon.svg             # فاوآیکون
│  │  ├─ not-found.tsx        # صفحه ۴۰۴
│  │  ├─ news/…               # فهرست و جزئیات اخبار
│  │  ├─ phones/…             # فهرست و مشخصات محصولات
│  │  ├─ prices/              # جدول قیمت‌ها
│  │  ├─ reviews/…            # فهرست و جزئیات بررسی‌ها
│  │  ├─ videos/…             # فهرست و جزئیات ویدئوها
│  │  ├─ used-phones/…        # آگهی‌های گوشی
│  │  ├─ simcards/…           # آگهی‌های سیم‌کارت
│  │  ├─ shops/…              # فهرست و پروفایل فروشگاه‌ها
│  │  └─ compare/             # ابزار مقایسه
│  ├─ components/             # Header، Footer، SearchBox، MobileDock،
│  │                          # NewsExplorer، PhonesExplorer، PricesExplorer،
│  │                          # UsedPhonesExplorer، SimcardsExplorer،
│  │                          # ShopsExplorer، CompareTool و ui
│  └─ lib/
│     ├─ data/                # داده‌های استاتیک (news, phones, market, content)
│     ├─ nav.ts               # آیتم‌های ناوبری
│     └─ utils.ts             # قالب‌بندی اعداد و قیمت فارسی
├─ Dockerfile
├─ docker-compose.yml
├─ .dockerignore
├─ next.config.ts
├─ eslint.config.mjs
├─ postcss.config.mjs
├─ tsconfig.json
└─ package.json
```

---

## دارایی‌ها و منابع

- **تصاویر محصولات، اخبار، بررسی‌ها و ویدئوها** از دامنه `s.mobile.ir` (کش تصاویر سایت اصلی) دانلود و در `public/images` قرار گرفته‌اند.
- **لوگوی اصلی** در `public/images/logo.png` نگهداری شده و در هدر، فوتر و فاوآیکون (بازطراحی برداری) استفاده می‌شود.
- **فونت Vazirmatn** نسخه ۳۳ از مخزن رسمی (rastikerdar/vazirmatn) دانلود شده است.
- **متن‌ها و قیمت‌ها** نمونه‌هایی از صفحات عمومی mobile.ir در تاریخ آذر ۱۴۰۵ هستند و در فایل‌های `src/lib/data` به‌صورت ساخت‌یافته نگهداری می‌شوند.

## محدودیت‌ها

- این پروژه **فقط فرانت‌اند** است: بک‌اند، پایگاه داده، احراز هویت، پرداخت و ارسال آگهی واقعی ندارد.
- دکمه‌هایی مانند «تماس با فروشنده» یا «درج آگهی رایگان» در این نسخه نمایشی هستند و فرمی ارسال نمی‌کنند.
- داده‌ها استاتیک هستند و قیمت‌ها به‌صورت لحظه‌ای از سرور دریافت نمی‌شوند.
- چهار ویدئوی دارای شناسه واقعی یوتیوب به‌صورت `iframe` (دامنه `youtube-nocookie.com`) پخش می‌شوند؛ بقیه فقط کاور و جزئیات دارند.

---

## انتشار روی گیت‌هاب

اگر مخزن گیت‌هاب از قبل ساخته شده است:

```bash
git remote add origin https://github.com/<USERNAME>/<REPO>.git
git branch -M main
git push -u origin main
```

یا اگر مخزن ساخته نشده، ابتدا یک مخزن خالی (بدون README و .gitignore) در گیت‌هاب بسازید و سپس دستورهای بالا را اجرا کنید.

> توجه: پوشه‌های `node_modules` و `.next` در `.gitignore` هستند و در مخزن قرار نمی‌گیرند؛ اما پوشه `screenshots` برای نمایش در README در مخزن قرار دارد.

---

## مجوز و سلب مسئولیت

این پروژه صرفاً یک نمونه بازطراحی رابط کاربری برای اهداف نمایشی و آموزشی است. تمامی حقوق محتوای متنی و تصویری متعلق به صاحبان اصلی آن (mobile.ir) است.
