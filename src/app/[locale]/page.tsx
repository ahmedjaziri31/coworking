import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Check,
  Users,
  MonitorSpeaker,
  DoorClosed,
  TreePalm,
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n";
import { getDict } from "@/messages";
import { site } from "@/config/site";

const spaceIcons = [Users, MonitorSpeaker, DoorClosed, TreePalm];
const galleryImages = [
  "/gallery/open-space.svg",
  "/gallery/meeting-room.svg",
  "/gallery/patio.svg",
  "/gallery/terrace.svg",
  "/gallery/desks.svg",
  "/gallery/lounge.svg",
];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const dict = getDict(l);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-carbon text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(circle at 80% 20%, #3D4FC4 0%, transparent 50%), radial-gradient(circle at 10% 90%, #2B3990 0%, transparent 40%)",
          }}
        />
        <div className="container-page relative py-20 md:py-28">
          <span className="inline-block rounded-full bg-brand/30 px-4 py-1.5 text-sm font-medium text-white">
            {dict.hero.badge}
          </span>
          <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-tight md:text-5xl">
            {dict.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">{dict.hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href={`/${l}/reservation`} className="btn-brand">
              {dict.hero.ctaBook}
              <ArrowRight size={18} className="rtl:rotate-180" />
            </Link>
            <Link
              href={`/${l}#spaces`}
              className="inline-flex items-center justify-center rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-carbon"
            >
              {dict.hero.ctaSpaces}
            </Link>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6">
            {dict.hero.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-2xl font-extrabold text-brand-light">{stat.value}</dt>
                <dd className="mt-1 text-xs text-white/60">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* About */}
      <section className="container-page grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="section-title">{dict.about.title}</h2>
          <p className="mt-4 leading-relaxed text-carbon/70">{dict.about.text}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {dict.about.points.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm text-carbon/80">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf/15 text-leaf">
                  <Check size={14} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/gallery/open-space.svg"
          alt="Space 3"
          className="h-72 w-full rounded-2xl object-cover lg:h-80"
        />
      </section>

      {/* Spaces */}
      <section id="spaces" className="bg-paper py-16">
        <div className="container-page">
          <h2 className="section-title text-center">{dict.spaces.title}</h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-carbon/60">
            {dict.spaces.subtitle}
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.spaces.items.map((space, i) => {
              const Icon = spaceIcons[i];
              return (
                <div
                  key={space.name}
                  className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <Icon size={24} />
                  </span>
                  <h3 className="mt-4 font-bold text-carbon">{space.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-carbon/65">{space.desc}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-brand">
                    {space.capacity}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="container-page py-16">
        <h2 className="section-title text-center">{dict.gallery.title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-carbon/60">
          {dict.gallery.subtitle}
        </p>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {galleryImages.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt="Space 3"
              className="h-44 w-full rounded-xl object-cover transition hover:opacity-90 md:h-52"
            />
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-carbon py-16 text-white">
        <div className="container-page">
          <h2 className="text-center text-3xl font-extrabold tracking-tight">
            {dict.pricing.title}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-white/60">
            {dict.pricing.subtitle}
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {dict.pricing.plans.map((plan, i) => {
              const popular = i === 1;
              const period =
                plan.period === "day"
                  ? dict.pricing.perDay
                  : plan.period === "week"
                    ? dict.pricing.perWeek
                    : dict.pricing.perMonth;
              return (
                <div
                  key={plan.name}
                  className={`relative rounded-2xl p-7 ${
                    popular
                      ? "bg-brand shadow-xl ring-2 ring-brand-light"
                      : "bg-white/5 ring-1 ring-white/10"
                  }`}
                >
                  {popular && (
                    <span className="absolute -top-3 ltr:left-6 rtl:right-6 rounded-full bg-leaf px-3 py-1 text-xs font-bold text-white">
                      {dict.pricing.popular}
                    </span>
                  )}
                  <h3 className="font-bold">{plan.name}</h3>
                  <p className="mt-3 text-3xl font-extrabold">
                    {plan.price}
                    <span className="text-sm font-medium text-white/60"> {period}</span>
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-white/85">
                        <Check size={15} className="shrink-0 text-leaf" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/${l}/reservation`}
                    className={`mt-6 inline-flex w-full items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition ${
                      popular
                        ? "bg-white text-brand hover:bg-gray-100"
                        : "bg-brand text-white hover:bg-brand-dark"
                    }`}
                  >
                    {dict.pricing.book}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container-page py-16">
        <h2 className="section-title text-center">{dict.contact.title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-carbon/60">
          {dict.contact.subtitle}
        </p>
        <div className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-xl bg-paper p-5">
            <MapPin size={20} className="mt-0.5 shrink-0 text-brand" />
            <div>
              <p className="text-sm font-semibold text-carbon">{dict.contact.address}</p>
              <p className="mt-1 text-sm text-carbon/65">{site.address[l]}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl bg-paper p-5">
            <Clock size={20} className="mt-0.5 shrink-0 text-brand" />
            <div>
              <p className="text-sm font-semibold text-carbon">{dict.contact.hours}</p>
              <p className="mt-1 text-sm text-carbon/65">{site.hours[l]}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl bg-paper p-5">
            <Phone size={20} className="mt-0.5 shrink-0 text-brand" />
            <div>
              <p className="text-sm font-semibold text-carbon">{dict.contact.phone}</p>
              <p className="mt-1 text-sm text-carbon/65" dir="ltr">{site.phone}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl bg-paper p-5">
            <Mail size={20} className="mt-0.5 shrink-0 text-brand" />
            <div>
              <p className="text-sm font-semibold text-carbon">{dict.contact.email}</p>
              <p className="mt-1 text-sm text-carbon/65">{site.email}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
