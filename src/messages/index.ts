import type { Locale } from "@/lib/i18n";
import { fr, type Dict } from "./fr";
import { ar } from "./ar";

const dictionaries: Record<Locale, Dict> = { fr, ar };

export function getDict(locale: Locale): Dict {
  return dictionaries[locale];
}

export type { Dict };
