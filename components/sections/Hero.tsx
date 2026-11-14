import { ArrowDown, Download } from "@/components/icons";
import type { Dictionary } from "@/content/types";

export function Hero({ t, cv }: { t: Dictionary["hero"]; cv: string | null }) {
  return (
    <section aria-labelledby="h-hero" className="pb-24 pt-20 md:pb-32 md:pt-28">
      <div className="container-page">
        <div className="hero-in max-w-[860px]">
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
        </div>
      </div>
    </section>
  );
}
