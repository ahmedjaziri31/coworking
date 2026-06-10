"use client";

import { useState } from "react";
import { MessageCircle, Mail } from "lucide-react";
import type { Dict } from "@/messages";
import { site, whatsappLink } from "@/config/site";

interface BookingFormProps {
  t: Dict["booking"];
}

export default function BookingForm({ t }: BookingFormProps) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    space: t.spaces[0],
    formula: t.formulas[0],
    people: "1",
    note: "",
  });

  const set = (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [key]: e.target.value });

  const message = [
    t.waIntro,
    `• ${t.name}: ${form.name}`,
    `• ${t.phone}: ${form.phone}`,
    `• ${t.date}: ${form.date}`,
    `• ${t.space}: ${form.space}`,
    `• ${t.formula}: ${form.formula}`,
    `• ${t.people}: ${form.people}`,
    form.note ? `• ${t.note}: ${form.note}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    "Réservation Space 3"
  )}&body=${encodeURIComponent(message)}`;

  const inputClass =
    "w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-brand focus:outline-none";
  const labelClass = "mb-1 block text-xs font-semibold text-carbon/60";

  return (
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>{t.name}</label>
          <input className={inputClass} value={form.name} onChange={set("name")} required />
        </div>
        <div>
          <label className={labelClass}>{t.phone}</label>
          <input className={inputClass} value={form.phone} onChange={set("phone")} required dir="ltr" />
        </div>
        <div>
          <label className={labelClass}>{t.date}</label>
          <input type="date" className={inputClass} value={form.date} onChange={set("date")} required />
        </div>
        <div>
          <label className={labelClass}>{t.people}</label>
          <input type="number" min="1" max="20" className={inputClass} value={form.people} onChange={set("people")} />
        </div>
        <div>
          <label className={labelClass}>{t.space}</label>
          <select className={inputClass} value={form.space} onChange={set("space")}>
            {t.spaces.map((space) => (
              <option key={space} value={space}>{space}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>{t.formula}</label>
          <select className={inputClass} value={form.formula} onChange={set("formula")}>
            {t.formulas.map((formula) => (
              <option key={formula} value={formula}>{formula}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className={labelClass}>{t.note}</label>
        <textarea className={inputClass} rows={3} placeholder={t.notePlaceholder} value={form.note} onChange={set("note")} />
      </div>
      <div className="flex flex-col gap-3">
        <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="btn-brand w-full">
          <MessageCircle size={18} />
          {t.sendWhatsapp}
        </a>
        <a href={mailto} className="text-center text-sm font-medium text-brand hover:underline">
          <Mail size={15} className="mb-0.5 inline ltr:mr-1 rtl:ml-1" />
          {t.sendEmail}
        </a>
      </div>
    </form>
  );
}
