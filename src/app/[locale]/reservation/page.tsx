import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { getDict } from "@/messages";
import BookingForm from "@/components/BookingForm";

export default async function ReservationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const dict = getDict(l);

  return (
    <div className="bg-paper py-12">
      <div className="container-page max-w-2xl">
        <h1 className="text-3xl font-extrabold text-carbon">{dict.booking.title}</h1>
        <p className="mt-2 text-carbon/60">{dict.booking.subtitle}</p>
        <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <BookingForm t={dict.booking} />
        </div>
      </div>
    </div>
  );
}
