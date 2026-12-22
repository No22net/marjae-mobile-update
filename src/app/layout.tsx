import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileDock } from "@/components/MobileDock";

export const metadata: Metadata = {
  title: {
    default: "مرجع موبایل ایران | اخبار، قیمت و بررسی گوشی",
    template: "%s | مرجع موبایل ایران",
  },
  description:
    "نسخه بازطراحی‌شده مرجع موبایل ایران؛ اخبار موبایل، قیمت لحظه‌ای گوشی، مشخصات کامل، بررسی تخصصی، ویدئو و بازار کاربران.",
  keywords: ["قیمت گوشی", "اخبار موبایل", "بررسی گوشی", "مشخصات گوشی", "موبایل", "تبلت"],
  authors: [{ name: "mobile.ir" }],
  openGraph: {
    title: "مرجع موبایل ایران | اخبار، قیمت و بررسی گوشی",
    description: "اخبار، قیمت لحظه‌ای، مشخصات و بررسی تخصصی گوشی، تبلت و ساعت هوشمند",
    locale: "fa_IR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0F14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <Header />
        <main className="pb-20 md:pb-0">{children}</main>
        <Footer />
        <MobileDock />
      </body>
    </html>
  );
}
