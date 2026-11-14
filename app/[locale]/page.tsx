import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { getDictionary } from "@/content";
import { type Locale } from "@/lib/i18n";
import { cvHref } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale);
  return {
    title: { absolute: t.meta.title },
    alternates: {
      canonical: `/${locale}`,
      languages: { "pt-BR": "/pt", en: "/en", "x-default": "/pt" },
    },
    openGraph: { title: t.meta.title, description: t.meta.description, url: `/${locale}` },
  };
}

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getDictionary(locale);
  const cv = cvHref(locale);
  const other = locale === "pt" ? "en" : "pt";

  return (
    <>
      <Header locale={locale} nav={t.nav} cv={cv} altHref={`/${other}`} anchorBase="" />
      <main id="conteudo">
        <Hero
          t={t.hero}
          cv={cv}
          credentialUrl={t.education.certificate.verifyUrl}
          external={t.external}
        />
        <Projects t={t.projects} locale={locale} external={t.external} />
        <Skills t={t.skills} />
        <Education t={t.education} external={t.external} />
        <About t={t.about} />
        <Contact t={t.contact} cv={cv} external={t.external} />
      </main>
      <Footer name={t.hero.name} tagline={t.footer.tagline} />
    </>
  );
}
