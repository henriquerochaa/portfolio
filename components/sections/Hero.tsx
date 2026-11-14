import { ArrowDown, ArrowUpRight, Download, ExternalLink } from "@/components/icons";
import { HeroTrace } from "@/components/HeroTrace";
import type { Dictionary } from "@/content/types";

export function Hero({
  t,
  cv,
  credentialUrl,
  external,
}: {
  t: Dictionary["hero"];
  cv: string | null;
  credentialUrl: string;
  external: string;
}) {
  return (
    <section aria-labelledby="h-hero" className="pb-24 pt-20 md:pb-32 md:pt-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="hero-in max-w-[860px] lg:col-span-8">
          <p style={{ "--i": 0 } as React.CSSProperties} className="text-lg font-medium text-text">
            {t.name}
          </p>
          <p style={{ "--i": 1 } as React.CSSProperties} className="eyebrow mt-3">
            {t.eyebrow}
          </p>
          <h1
            id="h-hero"
            style={{ "--i": 2 } as React.CSSProperties}
            className="mt-8 text-balance text-[42px] font-semibold leading-[1.06] tracking-[-0.035em] md:text-[72px] md:leading-[1.03]"
          >
            {t.title}
          </h1>
          <p
            style={{ "--i": 3 } as React.CSSProperties}
            className="mt-7 max-w-[620px] text-lg leading-[1.6] text-text-soft md:text-[19px]"
          >
            {t.lead}
          </p>
          <div
            style={{ "--i": 4 } as React.CSSProperties}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <a href="#projetos" className="btn btn-primary">
              {t.ctaProjects}
              <ArrowDown aria-hidden="true" className="size-4" strokeWidth={1.8} />
            </a>
            {cv ? (
              <a href={cv} className="btn btn-secondary">
                {t.ctaCv}
                <Download aria-hidden="true" className="size-4" strokeWidth={1.8} />
              </a>
            ) : null}
            <a href="#contato" className="btn btn-secondary">
              {t.ctaContact}
            </a>
          </div>
          <div style={{ "--i": 5 } as React.CSSProperties} className="mt-12">
            <p className="sr-only">{t.stackLabel}</p>
            <ul className="flex flex-wrap gap-2">
              {t.stack.map((s) => (
                <li key={s} className="tag">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <p
            style={{ "--i": 6 } as React.CSSProperties}
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-muted"
          >
            <span className="font-mono text-xs text-brand">{t.credential.label}</span>
            <span className="text-text-soft">{t.credential.title}</span>
            <ExternalLink
              href={credentialUrl}
              srHint={external}
              className="inline-flex min-h-11 items-center gap-1 text-text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-text"
            >
              {t.credential.verify}
              <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
            </ExternalLink>
          </p>
        </div>
        <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
          <HeroTrace t={t.trace} />
        </div>
      </div>
    </section>
  );
}
