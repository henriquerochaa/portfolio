import { ArrowDown, ArrowUpRight, Download, ExternalLink, Mail } from "@/components/icons";
import { HeroTrace } from "@/components/HeroTrace";
import type { Dictionary } from "@/content/types";
import { links } from "@/lib/site";

const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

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
    <section aria-labelledby="h-hero" className="pb-20 pt-16 md:pb-28 md:pt-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="hero-in max-w-[820px] lg:col-span-8">
          <p style={i(0)} className="text-[15px] font-medium text-text">
            {t.name} <span className="text-text-muted">· {t.role}</span>
          </p>
          <h1
            id="h-hero"
            style={i(1)}
            className="mt-6 text-balance text-[38px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[44px] md:text-[64px] md:leading-[1.03]"
          >
            {t.title}
          </h1>
          <p style={i(2)} className="mt-6 max-w-[640px] text-lg leading-[1.6] text-text-soft">
            {t.lead}
          </p>
          <p style={i(3)} className="mt-4 font-mono text-[13px] text-text-muted">
            {t.logistics}
          </p>
          <div
            style={i(4)}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <a href="#projetos" className="btn btn-primary">
              {t.ctaProjects}
              <ArrowDown aria-hidden="true" className="nudge-down size-4" strokeWidth={1.8} />
            </a>
            {cv ? (
              <a href={cv} className="btn btn-secondary">
                {t.ctaCv}
                <Download aria-hidden="true" className="size-4" strokeWidth={1.8} />
              </a>
            ) : null}
            <div className="flex items-center gap-5 sm:ml-2">
              <ExternalLink href={links.linkedin} srHint={external} className="link-quiet">
                LinkedIn
                <ArrowUpRight aria-hidden="true" className="nudge-ur size-3.5" strokeWidth={1.8} />
              </ExternalLink>
              <ExternalLink href={links.github} srHint={external} className="link-quiet">
                GitHub
                <ArrowUpRight aria-hidden="true" className="nudge-ur size-3.5" strokeWidth={1.8} />
              </ExternalLink>
              <a href={`mailto:${links.email}`} className="link-quiet">
                <Mail aria-hidden="true" className="size-4" strokeWidth={1.8} />
                E-mail
              </a>
            </div>
          </div>
          <div style={i(5)} className="mt-10">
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
            style={i(6)}
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-muted"
          >
            <span className="font-mono text-xs text-brand">{t.credential.label}</span>
            <span className="text-text-soft">{t.credential.title}</span>
            <ExternalLink
              href={credentialUrl}
              srHint={external}
              className="inline-flex min-h-11 items-center gap-1 text-text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-text"
            >
              {t.credential.verify}
              <ArrowUpRight aria-hidden="true" className="nudge-ur size-3.5" strokeWidth={1.8} />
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
