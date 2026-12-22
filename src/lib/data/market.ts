export type Shop = {
  slug: string;
  name: string;
  province: string;
  phones: number;
  address: string;
  phone: string;
  description: string;
  tags: string[];
  since: string;
  rating: number;
  verified: boolean;
  hours: string;
};

export const shops: Shop[] = [
  {
    slug: "alzahra",
    name: "فروشگاه الزهرا",
    province: "تهران",
    phones: 95,
    address: "خیابان جمهوری، بازار چارسو، طبقه اول، واحد C24",
    phone: "021-66123456",
    description:
      "تضمین اصالت کالا و لوازم جانبی به همراه مهلت تست ۷ روزه. امکان پرداخت در محل برای تهران با کارت بانکی و ارسال کالا به تمام نقاط ایران.",
    tags: ["ارسال سراسر کشور", "مهلت تست ۷ روزه", "گارانتی اصالت"],
    since: "۱۳۸۵",
    rating: 4.8,
    verified: true,
    hours: "۱۰:۰۰ تا ۲۰:۰۰",
  },
  {
    slug: "darsoo",
    name: "فروشگاه دارسو",
    province: "تهران",
    phones: 45,
    address: "خیابان جمهوری، تقاطع پل حافظ، پاساژ چارسو، طبقه اول، واحد C-11",
    phone: "021-91009828",
    description:
      "دارای نماد اعتماد الکترونیکی، تحویل فوری برای تهران و ارسال به سراسر ایران با پست پیشتاز و تیپاکس. مهلت تست و تعویض ۷ روزه.",
    tags: ["نماد اعتماد", "ارسال سریع", "گارانتی شرکتی"],
    since: "۱۳۹۲",
    rating: 4.7,
    verified: true,
    hours: "۱۰:۳۰ تا ۱۹:۳۰",
  },
  {
    slug: "tchmarket",
    name: "فروشگاه تی سی اچ مارکت",
    province: "تهران",
    phones: 41,
    address: "خیابان مطهری، قبل از شریعتی، روبروی ترکمنستان، پلاک ۳۳",
    phone: "021-88501234",
    description:
      "فروشگاه اینترنتی کالای دیجیتال؛ ارائه‌دهنده گوشی‌های موبایل، تبلت و لوازم جانبی با گارانتی معتبر و امکان خرید آنلاین.",
    tags: ["فروشگاه اینترنتی", "کالای دیجیتال"],
    since: "۱۳۹۴",
    rating: 4.5,
    verified: true,
    hours: "۹:۰۰ تا ۱۸:۰۰",
  },
  {
    slug: "elahidoost",
    name: "موبایل الهی دوست",
    province: "اصفهان",
    phones: 96,
    address: "اصفهان، خیابان طالقانی، بعد از چهارراه سرتیپ، جنب الکترونیک زرگرزاده",
    phone: "031-32361262",
    description:
      "نمایندگی رسمی همراه اول، رایتل و ایرانسل. فروش تلفن همراه و ثابت و لوازم جانبی با کمترین قیمت و ارسال به سراسر کشور.",
    tags: ["نمایندگی رسمی", "ارسال سراسر کشور", "گارانتی ۱۸ ماهه"],
    since: "۱۳۸۳",
    rating: 4.6,
    verified: true,
    hours: "۹:۳۰ تا ۲۰:۳۰",
  },
  {
    slug: "javan",
    name: "موبایل جوان",
    province: "اصفهان",
    phones: 90,
    address: "اصفهان، خیابان طالقانی، حدفاصل چهارراه سرتیپ و چهارراه خلجا، قبل از بن‌بست ۱۷",
    phone: "031-32346710",
    description:
      "نمایندگی شرکت ایرانسل و مرکز تعمیرات تخصصی. فروش انواع گوشی با ضمانت و ارسال سراسر کشور.",
    tags: ["نمایندگی ایرانسل", "مرکز تعمیرات", "ارسال سراسری"],
    since: "۱۳۸۸",
    rating: 4.4,
    verified: true,
    hours: "۹:۰۰ تا ۲۱:۰۰",
  },
  {
    slug: "atrinkala",
    name: "فروشگاه آترین کالا",
    province: "تهران",
    phones: 21,
    address: "سه‌راه امین حضور، خیابان ایران، بازار بزرگ امیرکبیر، طبقه همکف، پلاک ۴۶۰",
    phone: "021-33551234",
    description: "عرضه گوشی‌های اورجینال با گارانتی شرکتی و قیمت‌های رقابتی در قلب بازار موبایل تهران.",
    tags: ["گارانتی شرکتی", "قیمت رقابتی"],
    since: "۱۳۹۰",
    rating: 4.3,
    verified: true,
    hours: "۹:۰۰ تا ۱۷:۳۰",
  },
  {
    slug: "sunmedia",
    name: "فروشگاه خورشید ارتباطات",
    province: "اصفهان",
    phones: 36,
    address: "اصفهان، خیابان بزرگمهر، خیابان هشت‌بهشت غربی، ساختمان دنیا، طبقه ۱، واحد ۴",
    phone: "031-36637434",
    description: "فروش و تعمیرات تبلت و گوشی همراه با دو شعبه فعال در اصفهان و پشتیبانی فنی تخصصی.",
    tags: ["تعمیرات تبلت", "دو شعبه"],
    since: "۱۳۸۹",
    rating: 4.2,
    verified: true,
    hours: "۹:۳۰ تا ۲۰:۰۰",
  },
  {
    slug: "mazaheri",
    name: "موبایل مظاهری",
    province: "اصفهان",
    phones: 43,
    address: "اصفهان، خیابان طالقانی، چهارراه سرتیپ، داخل کوچه ۲۱",
    phone: "031-32224567",
    description: "یکی از قدیمی‌ترین فروشگاه‌های موبایل اصفهان با بیش از سه دهه تجربه در فروش و خدمات پس از فروش.",
    tags: ["باسابقه", "فروش و خدمات"],
    since: "۱۳۷۱",
    rating: 4.5,
    verified: false,
    hours: "۹:۰۰ تا ۲۰:۰۰",
  },
  {
    slug: "arian",
    name: "فروشگاه آرین",
    province: "اصفهان",
    phones: 499,
    address: "ابتدای خیابان فردوسی، روبروی بازار موبایل، ساختمان کیمیا، طبقه اول، واحد ۱",
    phone: "031-32201122",
    description:
      "فروش انواع موبایل، تبلت و لوازم جانبی لوکس و نایاب با قیمت مناسب و پشتیبانی حضوری، تلفنی و اینترنتی. فروش تخصصی شیائومی در اصفهان.",
    tags: ["بیشترین تنوع", "فروش تخصصی شیائومی", "عمده و جزئی"],
    since: "۱۳۸۶",
    rating: 4.6,
    verified: true,
    hours: "۹:۰۰ تا ۲۰:۳۰",
  },
  {
    slug: "qeshmkala",
    name: "فروشگاه قشم کالا",
    province: "هرمزگان",
    phones: 1,
    address: "جزیره قشم، شهر درگهان، روبروی مجتمع تجاری دریا، پلاک ۱۰۴",
    phone: "076-35221234",
    description: "عرضه گوشی‌های وارداتی با قیمت منطقه آزاد و ارسال به سراسر کشور.",
    tags: ["منطقه آزاد", "قیمت ویژه"],
    since: "۱۳۹۶",
    rating: 4.1,
    verified: false,
    hours: "۱۰:۰۰ تا ۲۱:۰۰",
  },
  {
    slug: "rojinkala",
    name: "فروشگاه روژین کالا",
    province: "کردستان",
    phones: 9,
    address: "شهرستان سقز، سه‌راه مسجد جامع، کوچه مسجد جامع، پاساژ موبایل و کامپیوتر، طبقه همکف، واحد ۱",
    phone: "087-36234567",
    description:
      "واردکننده گوشی‌های پرچمدار روز دنیا؛ فروش برندهای اپل، سامسونگ، شیائومی، وان‌پلاس، آنر، ویوو، اوپو و هواوی با ضمانت اصلی بودن کالا.",
    tags: ["پرچمداران", "ارسال سراسر کشور"],
    since: "۱۳۹۵",
    rating: 4.4,
    verified: true,
    hours: "۹:۳۰ تا ۲۰:۰۰",
  },
  {
    slug: "mobotel",
    name: "فروشگاه موبوتل",
    province: "تهران",
    phones: 28,
    address: "تهران، میدان آزادی، بعد از خیابان استاد معین، خیابان حیدر تاش، طبقه اول، واحد ۱",
    phone: "021-66001234",
    description: "دارای نماد اعتماد از وزارت صنعت و معدن و ثبت‌شده در ستاد ساماندهی پایگاه‌های اینترنتی با درگاه امن SSL.",
    tags: ["نماد اعتماد", "فروش اینترنتی"],
    since: "۱۳۹۳",
    rating: 4.3,
    verified: true,
    hours: "۹:۰۰ تا ۱۹:۰۰",
  },
];

export const provinces = ["همه", ...Array.from(new Set(shops.map((s) => s.province)))];

export type UsedPhone = {
  id: number;
  title: string;
  faModel: string;
  brandFa: string;
  condition: "نو" | "کارکرده";
  price: number | null;
  city: string;
  updated: string;
  note?: string;
  image?: string;
  specsSlug?: string;
  seller: string;
  storage?: string;
  color?: string;
};

export const usedPhones: UsedPhone[] = [
  { id: 320681, title: "Apple iPhone 18 Pro Max", faModel: "آیفون ۱۸ پرو مکس", brandFa: "اپل", condition: "نو", price: 428_000_000, city: "تهران", updated: "امروز", seller: "دیموسل", specsSlug: "apple-iphone-18-pro-max", image: "/images/phones/iphone-18-pro-max.jpg", storage: "256 گیگ", color: "تیتانیوم طبیعی", note: "پارت نامبر ZA، اکتیو و غیراکتیو، ۴ رنگ موجود. حافظه ۲۵۶ و ۵۱۲ گیگ." },
  { id: 320680, title: "Apple iPhone 18 Pro", faModel: "آیفون ۱۸ پرو", brandFa: "اپل", condition: "نو", price: 401_000_000, city: "اصفهان", updated: "۴ روز پیش", seller: "دیموسل", specsSlug: "apple-iphone-18-pro", image: "/images/phones/iphone-18-pro.jpg", storage: "256 گیگ", color: "نارنجی تیتانیومی", note: "پارت نامبر ZA، ۴ رنگ موجود، حافظه ۲۵۶ و ۵۱۲ گیگ، استعلام قیمت با تماس." },
  { id: 320683, title: "Apple iPhone 17", faModel: "آیفون ۱۷", brandFa: "اپل", condition: "نو", price: 267_000_000, city: "تهران", updated: "امروز", seller: "فروشگاه الزهرا", storage: "256 گیگ", color: "مشکی" },
  { id: 320804, title: "Apple iPhone 16 Pro Max", faModel: "آیفون ۱۶ پرو مکس", brandFa: "اپل", condition: "نو", price: 410_000_000, city: "تهران", updated: "امروز", seller: "فروشگاه دارسو", specsSlug: "apple-iphone-16", storage: "256 گیگ", color: "تیتانیوم صحرایی" },
  { id: 320807, title: "Samsung Galaxy S25 Ultra", faModel: "گلکسی اس ۲۵ اولترا", brandFa: "سامسونگ", condition: "نو", price: 370_000_000, city: "اصفهان", updated: "دیروز", seller: "موبایل جوان", specsSlug: "samsung-galaxy-s25-ultra", image: "/images/phones/galaxy-s25-ultra.jpg", storage: "512 گیگ", color: "تیتانیوم مشکی" },
  { id: 320806, title: "Samsung Galaxy S26 Ultra", faModel: "گلکسی اس ۲۶ اولترا", brandFa: "سامسونگ", condition: "نو", price: 440_000_000, city: "تهران", updated: "امروز", seller: "فروشگاه الزهرا", specsSlug: "samsung-galaxy-s26-ultra", image: "/images/phones/galaxy-s26-ultra.jpg", storage: "256 گیگ", color: "مشکی" },
  { id: 320819, title: "Apple iPhone Duo", faModel: "آیفون دوئو", brandFa: "اپل", condition: "نو", price: 680_000_000, city: "تهران", updated: "امروز", seller: "فروشگاه دارسو", specsSlug: "apple-iphone-duo", image: "/images/phones/iphone-duo.jpg", storage: "512 گیگ", color: "نقره‌ای" },
  { id: 320813, title: "Xiaomi 18", faModel: "شیائومی ۱۸", brandFa: "شیائومی", condition: "نو", price: 298_000_000, city: "تهران", updated: "امروز", seller: "فروشگاه آرین", specsSlug: "xiaomi-18", image: "/images/phones/xiaomi-18.jpg", storage: "256 گیگ", color: "مشکی" },
  { id: 320822, title: "Apple iPhone 13", faModel: "آیفون ۱۳", brandFa: "اپل", condition: "کارکرده", price: 120_000_000, city: "تهران", updated: "۲ روز پیش", seller: "کاربر", storage: "128 گیگ", color: "آبی", note: "سلامت باتری ۸۶ درصد، بدون خط و خش، جعبه اصلی موجود است." },
  { id: 320825, title: "Xiaomi Redmi Note 14S", faModel: "ردمی نوت ۱۴ اس", brandFa: "شیائومی", condition: "کارکرده", price: 52_000_000, city: "اصفهان", updated: "۳ روز پیش", seller: "کاربر", storage: "256 گیگ", color: "مشکی", note: "در حد صفر، ۳ ماه استفاده شده، گارانتی شرکتی دارد." },
  { id: 320798, title: "Xiaomi 11 Lite 5G NE", faModel: "شیائومی ۱۱ لایت", brandFa: "شیائومی", condition: "کارکرده", price: null, city: "تهران", updated: "۱ هفته پیش", seller: "کاربر", storage: "256 گیگ", color: "سفید", note: "بدون تعمیر و ضربه و خط و خش. باتری ۶۰ درصد (نیاز به تعویض). دکمه پاور نیاز به تعمیر." },
  { id: 320802, title: "Samsung Galaxy Note10+", faModel: "گلکسی نوت ۱۰ پلاس", brandFa: "سامسونگ", condition: "کارکرده", price: null, city: "تهران", updated: "۱ هفته پیش", seller: "کاربر", storage: "256 گیگ", color: "آبی", note: "به‌همراه قلم اصلی و قاب محافظ." },
  { id: 320794, title: "Samsung Galaxy A17 4G", faModel: "گلکسی آ ۱۷", brandFa: "سامسونگ", condition: "نو", price: null, city: "اصفهان", updated: "امروز", seller: "موبایل الهی دوست", specsSlug: "samsung-galaxy-a17", image: "/images/phones/galaxy-a17.jpg", storage: "128 گیگ", color: "مشکی", note: "قیمت توافقی؛ برای استعلام تماس بگیرید." },
];

export type SimCard = {
  id: number;
  operator: string;
  prefix: string;
  number: string;
  price: number | null;
  status: "صفر" | "کارکرده";
  type: "دائمی" | "اعتباری";
  special: boolean;
  city: string;
  updated: string;
  seller: string;
  phone: string;
  note?: string;
};

export const simCards: SimCard[] = [
  { id: 480863, operator: "ایرانسل", prefix: "0912", number: "325 0 196", price: 230_000_000, status: "صفر", type: "دائمی", special: true, city: "تهران", updated: "امروز", seller: "ویترین ویژه", phone: "0912-000-0000", note: "شماره رند ویژه با پیش‌شماره ۰۹۱۲." },
  { id: 480578, operator: "ایرانسل", prefix: "0912", number: "455 55 92", price: 650_000_000, status: "صفر", type: "دائمی", special: true, city: "تهران", updated: "امروز", seller: "ویترین ویژه", phone: "0912-000-0000", note: "شماره رند سه‌رقمی تکرار شونده." },
  { id: 480576, operator: "ایرانسل", prefix: "0912", number: "650 80 85", price: 330_000_000, status: "صفر", type: "دائمی", special: true, city: "تهران", updated: "امروز", seller: "ویترین ویژه", phone: "0912-000-0000", note: "شماره رند با الگوی خاص." },
  { id: 461049, operator: "ایرانسل", prefix: "0935", number: "7600600", price: 200_000_000, status: "صفر", type: "دائمی", special: true, city: "تهران", updated: "امروز", seller: "حسین صفایی", phone: "0912-104-5124", note: "خط صفر دائمی با الگوی رند." },
  { id: 464453, operator: "ایرانسل", prefix: "0935", number: "3101010", price: 1_500_000_000, status: "صفر", type: "دائمی", special: true, city: "تهران", updated: "امروز", seller: "حسین صفایی", phone: "0912-104-5124", note: "شماره فوق رند و کلکسیونی." },
  { id: 480070, operator: "ایرانسل", prefix: "0933", number: "3308930", price: 10_000_000, status: "صفر", type: "دائمی", special: true, city: "تهران", updated: "امروز", seller: "شایان کریمی", phone: "0900-111-0111", note: "انواع خط مطابق با بودجه و سلیقه شما موجود است." },
  { id: 480071, operator: "ایرانسل", prefix: "0933", number: "3305630", price: 10_000_000, status: "صفر", type: "دائمی", special: true, city: "تهران", updated: "امروز", seller: "شایان کریمی", phone: "0900-111-0111", note: "انواع خط مطابق با بودجه و سلیقه شما موجود است." },
  { id: 480074, operator: "ایرانسل", prefix: "0933", number: "3304230", price: 10_000_000, status: "صفر", type: "دائمی", special: true, city: "تهران", updated: "امروز", seller: "شایان کریمی", phone: "0900-111-0111", note: "انواع خط مطابق با بودجه و سلیقه شما موجود است." },
  { id: 480104, operator: "ایرانسل", prefix: "0935", number: "1130512", price: 5_500_000, status: "صفر", type: "دائمی", special: true, city: "تهران", updated: "امروز", seller: "شایان کریمی", phone: "0900-111-0111", note: "خط دائمی صفر با قیمت مناسب." },
  { id: 480112, operator: "ایرانسل", prefix: "0935", number: "1130690", price: 5_500_000, status: "صفر", type: "دائمی", special: false, city: "تهران", updated: "امروز", seller: "شایان کریمی", phone: "0900-111-0111", note: "خط دائمی صفر." },
  { id: 480138, operator: "ایرانسل", prefix: "0905", number: "1422282", price: 10_000_000, status: "صفر", type: "دائمی", special: true, city: "تهران", updated: "امروز", seller: "شایان کریمی", phone: "0900-111-0111", note: "شماره رند ۰۹۰۵." },
  { id: 480147, operator: "ایرانسل", prefix: "0937", number: "1322242", price: 10_000_000, status: "صفر", type: "دائمی", special: true, city: "تهران", updated: "امروز", seller: "شایان کریمی", phone: "0900-111-0111", note: "شماره رند ۰۹۳۷." },
  { id: 480149, operator: "ایرانسل", prefix: "0930", number: "1922232", price: 10_000_000, status: "صفر", type: "دائمی", special: true, city: "تهران", updated: "امروز", seller: "شایان کریمی", phone: "0900-111-0111", note: "شماره رند ۰۹۳۰." },
  { id: 480150, operator: "همراه اول", prefix: "0912", number: "118 22 33", price: 85_000_000, status: "کارکرده", type: "دائمی", special: true, city: "اصفهان", updated: "دیروز", seller: "کاربر", phone: "0913-000-0000", note: "خط دائمی کارکرده با الگوی رند." },
];
