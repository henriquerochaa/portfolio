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
import { type Locale, siteUrl } from "@/lib/i18n";
import { cvHref, links } from "@/lib/site";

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
      canonical: `/${locale}/`,
      languages: { "pt-BR": "/pt/", en: "/en/", "x-default": "/pt/" },
    },
    openGraph: {
      type: "website",
      siteName: "Henrique Daniel da Rocha",
      locale: locale === "pt" ? "pt_BR" : "en_US",
      title: t.meta.title,
      description: t.meta.description,
      url: `/${locale}/`,
      images: [{ url: `/og/${locale}.png`, width: 1200, height: 630, alt: t.meta.title }],
    },
    twitter: { card: "summary_large_image", images: [`/og/${locale}.png`] },
  };
}

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getDictionary(locale);
  const cv = cvHref(locale);
  const other = locale === "pt" ? "en" : "pt";

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Henrique Daniel da Rocha",
    jobTitle: t.hero.role,
    url: `${siteUrl}/${locale}/`,
    image: `${siteUrl}/foto-perfil.webp`,
    email: `mailto:${links.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Curitiba", addressRegion: "PR", addressCountry: "BR" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "UniBrasil" },
    sameAs: [links.github, links.linkedin],
    knowsAbout: ["Python", "SQL", "dbt", "Apache Airflow", "DuckDB", "PostgreSQL", "Data Engineering"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Header locale={locale} nav={t.nav} cv={cv} altHref={`/${other}/`} anchorBase="" />
      <main id="conteudo">
        <Hero
          t={t.hero}
          cv={cv}
          credentialUrl={t.education.certificate.verifyUrl}
          external={t.external}
        />
        <Projects t={t.projects} locale={locale} external={t.external} />
        <Skills t={t.skills} learning={t.education.learning} />
        <Education t={t.education} external={t.external} />
        <About t={t.about} />
        <Contact t={t.contact} cv={cv} external={t.external} />
      </main>
      <Footer name={t.hero.name} tagline={t.footer.tagline} />
    </>
  );
}
