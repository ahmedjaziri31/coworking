import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dir, isLocale, locales, type Locale } from "@/lib/i18n";
import { getDict } from "@/messages";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "ar"
    ? {
        title: "سبايس 3 | فضاء عمل مشترك في جربة",
        description:
          "فضاء عمل مشترك في جربة: فضاء مفتوح، قاعة اجتماعات، مكاتب خاصة وفناء خارجي. احجز مكانك.",
        icons: { icon: "/logo.png", apple: "/logo.png" },
      }
    : {
        title: "Space 3 | Coworking Space à Djerba",
        description:
          "Coworking space à Djerba : open space, salle de réunion, bureaux privés et patio extérieur. Réservez votre place.",
        icons: { icon: "/logo.png", apple: "/logo.png" },
      };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDict(locale as Locale);

  return (
    <html lang={locale} dir={dir(locale as Locale)}>
      <body className="flex min-h-screen flex-col">
        <Header locale={locale as Locale} nav={dict.nav} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale as Locale} dict={dict} />
      </body>
    </html>
  );
}
