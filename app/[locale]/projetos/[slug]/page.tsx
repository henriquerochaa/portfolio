import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ArrowRight, ArrowUpRight, ExternalLink } from "@/components/icons";
import { PipelineDiagram } from "@/components/PipelineDiagram";
import { getDictionary } from "@/content";
import type { ProjectSlug } from "@/content/types";
import { type Locale, locales } from "@/lib/i18n";
import { cvHref } from "@/lib/site";

type MDXContent = ComponentType<{ components?: Record<string, ComponentType> }>;

// caminhos estáticos: o bundler resolve exatamente estes quatro arquivos
const content: Record<ProjectSlug, Record<Locale, () => Promise<{ default: MDXContent }>>> = {
  olist: {
    pt: () => import("@/content/projects/olist.pt.mdx"),
    en: () => import("@/content/projects/olist.en.mdx"),
  },
  bcb: {
    pt: () => import("@/content/projects/bcb.pt.mdx"),
    en: () => import("@/content/projects/bcb.en.mdx"),
  },
};

const slugs = Object.keys(content) as ProjectSlug[];

const tocIds: Record<Locale, [string, string][]> = {
  pt: [
    ["problema", "Problema"],
    ["solucao", "Solução"],
    ["arquitetura", "Arquitetura"],
    ["implementacao", "Implementação"],
    ["trade-offs", "Trade-offs"],
    ["resultados", "Resultados"],
  ],
  en: [
    ["problem", "Problem"],
    ["solution", "Solution"],
    ["architecture", "Architecture"],
    ["implementation", "Implementation"],
    ["trade-offs", "Trade-offs"],
    ["results", "Results"],
  ],
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

type Params = Promise<{ locale: Locale; slug: ProjectSlug }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getDictionary(locale).projects.items.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/${locale}/projetos/${slug}/`,
      languages: {
        "pt-BR": `/pt/projetos/${slug}/`,
        en: `/en/projetos/${slug}/`,
        "x-default": `/pt/projetos/${slug}/`,
      },
    },
    openGraph: {
      type: "article",
      siteName: "Henrique Daniel da Rocha",
      locale: locale === "pt" ? "pt_BR" : "en_US",
      url: `/${locale}/projetos/${slug}/`,
      title: project.title,
      description: project.summary,
      images: [{ url: `/og/${locale}.png`, width: 1200, height: 630, alt: project.title }],
    },
    twitter: { card: "summary_large_image", images: [`/og/${locale}.png`] },
  };
}

export default async function CaseStudy({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const t = getDictionary(locale);
  const index = t.projects.items.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = t.projects.items[index];
  const next = t.projects.items[(index + 1) % t.projects.items.length];
  const { default: Content } = await content[slug][locale]();
  const other = locale === "pt" ? "en" : "pt";

  const Diagram = () => (
    <PipelineDiagram
      id={slug}
      locale={locale}
      title={t.caseStudy.diagramTitle}
      hint={t.caseStudy.diagramHint}
    />
  );

  return (
    <>
      <Header
        locale={locale}
        nav={t.nav}
        cv={cvHref(locale)}
        altHref={`/${other}/projetos/${slug}/`}
        anchorBase={`/${locale}/`}
      />
      <main id="conteudo">
        <article>
          <header className="border-b border-line pb-14 pt-12 md:pb-20 md:pt-16">
            <div className="container-page">
              <Link href={`/${locale}/#projetos`} className="link-quiet text-sm">
                <ArrowRight aria-hidden="true" className="size-4 rotate-180" strokeWidth={1.8} />
                {t.caseStudy.back}
              </Link>
              <p className="mt-10 font-mono text-xs leading-relaxed text-brand">{project.kicker}</p>
              <h1 className="mt-4 max-w-[900px] text-balance text-[38px] font-semibold leading-[1.06] tracking-[-0.03em] md:text-[60px]">
                {project.title}
              </h1>
              <p className="mt-6 max-w-[680px] text-lg leading-[1.6] text-text-soft">
                {project.summary}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <ExternalLink href={project.repo} srHint={t.external} className="btn btn-secondary">
                  {t.caseStudy.repo}
                  <ArrowUpRight aria-hidden="true" className="nudge-ur size-4" strokeWidth={1.8} />
                </ExternalLink>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <li key={s} className="tag">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </header>

          <div className="container-page grid gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-6">
            <nav aria-label={t.caseStudy.sections} className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-28">
                <p className="font-mono text-xs text-text-muted">{t.caseStudy.sections}</p>
                <ol className="mt-4 grid gap-1 border-l border-line">
                  {tocIds[locale].map(([id, label], i) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        className="-ml-px flex min-h-9 items-center gap-3 border-l border-transparent pl-4 text-sm text-text-muted transition-colors hover:border-brand hover:text-text"
                      >
                        <span className="font-mono text-[11px]">{i + 1}</span>
                        {label}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
            <div className="min-w-0 lg:col-span-9">
              <Content components={{ Diagram }} />
            </div>
          </div>
        </article>

        <aside className="border-t border-line py-14">
          <div className="container-page lg:grid lg:grid-cols-12 lg:gap-6">
            <Link
              href={`/${locale}/projetos/${next.slug}/`}
              className="group flex flex-col gap-2 rounded-2xl border border-line bg-ink-800 p-6 transition-colors hover:border-line-hover md:flex-row md:items-center md:justify-between md:p-8 lg:col-span-9 lg:col-start-4"
            >
              <span>
                <span className="block font-mono text-xs text-text-muted">{t.caseStudy.nextProject}</span>
                <span className="mt-2 block text-xl font-semibold md:text-2xl">{next.title}</span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-5 text-brand transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.8}
              />
            </Link>
          </div>
        </aside>
      </main>
      <Footer name={t.hero.name} tagline={t.footer.tagline} />
    </>
  );
}
