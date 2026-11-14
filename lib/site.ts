import { existsSync } from "node:fs";
import path from "node:path";
import type { Locale } from "./i18n";

export const links = {
  github: "https://github.com/henriquerochaa",
  linkedin: "https://www.linkedin.com/in/henrique-daniel-rocha/",
  email: "henriquedan1702@gmail.com",
} as const;

/**
 * O currículo só aparece quando o PDF existe em public/ no momento do build.
 * Assim o site nunca publica um link quebrado.
 */
export function cvHref(locale: Locale): string | null {
  const file = `cv-${locale}.pdf`;
  return existsSync(path.join(process.cwd(), "public", file)) ? `/${file}` : null;
}
