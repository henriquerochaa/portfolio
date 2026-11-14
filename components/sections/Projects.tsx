import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import type { Dictionary } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { SectionHeading } from "./SectionHeading";

export function Projects({
  t,
  locale,
  external,
}: {
  t: Dictionary["projects"];
  locale: Locale;
  external: string;
}) {
  return (
    <section id="projetos" aria-labelledby="h-proj" className="border-t border-line py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading id="h-proj" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        </Reveal>

        <div className="mt-12 grid gap-6 md:mt-16 lg:grid-cols-2">
          {t.items.map((p, i) => (
            <Reveal key={p.slug} as="article" delay={i * 0.06} className="h-full">
              <div className="project-card relative flex h-full flex-col rounded-2xl border border-line bg-ink-800 p-6 md:p-10">
                <p className="font-mono text-xs leading-relaxed text-brand">{p.kicker}</p>
                <h3 className="mt-4 text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[30px]">
                  <Link
                    href={`/${locale}/projetos/${p.slug}`}
                    className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
                  >
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-4 text-base leading-[1.65] text-text-muted">{p.summary}</p>

                <dl className="mt-7 grid gap-4 text-sm leading-[1.6]">
                  {p.facts.map((f) => (
                    <div key={f.label} className="grid gap-1 sm:grid-cols-[104px_minmax(0,1fr)] sm:gap-3">
                      <dt className="pt-px font-mono text-xs text-text-muted">{f.label}</dt>
                      <dd className="text-text-soft">{f.text}</dd>
                    </div>
                  ))}
                </dl>

                <ul className="mt-7 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li key={s} className="tag">
                      {s}
                    </li>
                  ))}
                </ul>

                <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-8">
                  <span aria-hidden="true" className="inline-flex items-center gap-2 text-[15px] font-medium text-brand">
                    {t.caseStudy}
                    <ArrowRight className="card-indicator size-4" strokeWidth={1.8} />
                  </span>
                  <ExternalLink href={p.repo} srHint={external} className="link-quiet">
                    {t.repo}
                    <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
                  </ExternalLink>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
