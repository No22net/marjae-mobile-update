const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toFa(input: string | number): string {
  return String(input).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

export function formatNumber(n: number): string {
  return toFa(n.toLocaleString("en-US"));
}

export function formatToman(n: number): string {
  return `${formatNumber(n)} تومان`;
}

export function compactPrice(n: number): string {
  if (n >= 1_000_000_000) return `${toFa((n / 1_000_000_000).toFixed(1).replace(/\.0$/, ""))} میلیارد`;
  if (n >= 1_000_000) return `${toFa(Math.round(n / 1_000_000).toLocaleString("en-US"))} میلیون`;
  return formatNumber(n);
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export const SITE = {
  name: "مرجع موبایل ایران",
  shortName: "mobile.ir",
  tagline: "مرجع موبایل ایران",
  url: "https://www.mobile.ir",
  description:
    "اخبار، بررسی تخصصی، قیمت لحظه‌ای و مشخصات کامل گوشی، تبلت و ساعت هوشمند در ایران",
};
