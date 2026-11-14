import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content";
import { htmlLang, isLocale, locales, siteUrl } from "@/lib/i18n";
import { inter, jetbrains } from "@/lib/fonts";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#0B0D10",
  colorScheme: "dark",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.title, template: `%s | Henrique Daniel da Rocha` },
    description: t.meta.description,
    authors: [{ name: "Henrique Daniel da Rocha", url: "https://github.com/henriquerochaa" }],
  };
}

// Marca o <html> com .js antes do primeiro paint: só então o estado oculto do reveal vale.
const jsFlag = "document.documentElement.classList.add('js')";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <html lang={htmlLang[locale]} className={`${inter.variable} ${jetbrains.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body>
        <a
          href="#conteudo"
          className="sr-only z-50 rounded-lg bg-brand px-4 py-3 font-medium text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          {t.skipLink}
        </a>
        {children}
      </body>
    </html>
  );
}
