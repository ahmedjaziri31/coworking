"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/messages";
import { site } from "@/config/site";
import Logo from "./Logo";

interface HeaderProps {
  locale: Locale;
  nav: Dict["nav"];
}

export default function Header({ locale, nav }: HeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const otherLocale: Locale = locale === "fr" ? "ar" : "fr";
  const switchHref = pathname.replace(`/${locale}`, `/${otherLocale}`);

  const links = [
    { href: `/${locale}#spaces`, label: nav.spaces },
    { href: `/${locale}#pricing`, label: nav.pricing },
    { href: `/${locale}#gallery`, label: nav.gallery },
    { href: `/${locale}#contact`, label: nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href={`/${locale}`} aria-label={site.name}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-carbon/75 transition hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={switchHref}
            className="rounded-md border border-gray-200 px-3 py-1.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
          >
            {otherLocale === "ar" ? "العربية" : "Français"}
          </Link>
          <Link href={`/${locale}/reservation`} className="btn-brand !py-2">
            {nav.book}
          </Link>
        </nav>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-gray-100 bg-white px-4 py-3 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-medium text-carbon/75"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2 flex items-center gap-3">
            <Link href={`/${locale}/reservation`} onClick={() => setOpen(false)} className="btn-brand flex-1 !py-2">
              {nav.book}
            </Link>
            <Link href={switchHref} className="rounded-md border border-gray-200 px-3 py-2 text-sm font-semibold text-brand">
              {otherLocale === "ar" ? "العربية" : "FR"}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
