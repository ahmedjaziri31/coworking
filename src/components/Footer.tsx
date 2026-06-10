import Link from "next/link";
import { MapPin, Phone, Mail, Facebook, Instagram } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/messages";
import { site } from "@/config/site";
import Logo from "./Logo";

interface FooterProps {
  locale: Locale;
  dict: Dict;
}

export default function Footer({ locale, dict }: FooterProps) {
  return (
    <footer className="bg-carbon text-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-white/70">{dict.footer.tagline}</p>
          <div className="mt-4 flex gap-3">
            <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"
               className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-brand">
              <Facebook size={16} />
            </a>
            <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"
               className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-brand">
              <Instagram size={16} />
            </a>
          </div>
        </div>
        <div>
          <p className="font-semibold">{dict.footer.quickLinks}</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li><Link href={`/${locale}#spaces`} className="hover:text-brand-light">{dict.nav.spaces}</Link></li>
            <li><Link href={`/${locale}#pricing`} className="hover:text-brand-light">{dict.nav.pricing}</Link></li>
            <li><Link href={`/${locale}/reservation`} className="hover:text-brand-light">{dict.nav.book}</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">{dict.footer.contact}</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li className="flex items-center gap-2">
              <MapPin size={16} className="shrink-0 text-brand-light" />
              {site.address[locale]}
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-brand-light" />
              <span dir="ltr">{site.phone}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="shrink-0 text-brand-light" />
              {site.email}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Space 3 Coworking. {dict.footer.rights}
      </div>
    </footer>
  );
}
