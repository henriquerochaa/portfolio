import { ArrowUpRight, ExternalLink } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import type { Dictionary } from "@/content/types";
import { SectionHeading } from "./SectionHeading";

export function Education({ t, external }: { t: Dictionary["education"]; external: string }) {
  const c = t.certificate;
  return (
    <section id="formacao" aria-labelledby="h-form" className="border-t border-line py-20 md:py-24">
      <div className="container-page">
        <Reveal>
          <SectionHeading id="h-form" eyebrow={t.eyebrow} title={t.title} />
        </Reveal>

        {/* Graduação e experiência primeiro, com o mesmo peso */}
        <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-2xl border border-line bg-ink-800 p-6 md:p-8">
              <p className="font-mono text-xs text-brand">{t.degree.label}</p>
              <h3 className="mt-3 text-xl font-semibold">{t.degree.title}</h3>
              <p className="mt-1 text-sm text-text-muted">{t.degree.detail}</p>
            </article>
          </Reveal>
          <Reveal delay={0.06}>
            <article className="h-full rounded-2xl border border-line bg-ink-800 p-6 md:p-8">
              <p className="font-mono text-xs text-brand">{t.experience.label}</p>
              <h3 className="mt-3 text-xl font-semibold">{t.experience.title}</h3>
              <p className="mt-1 text-sm leading-[1.55] text-text-muted">
                {t.experience.org} · {t.experience.period}
              </p>
              <p className="mt-3 text-sm leading-[1.6] text-text-soft">{t.experience.detail}</p>
            </article>
          </Reveal>
        </div>

        {/* Certificado profissional: texto + imagem do certificado + verificação */}
        <Reveal className="mt-6">
          <article className="grid overflow-hidden rounded-2xl border border-line bg-ink-800 lg:grid-cols-12">
            <div className="flex flex-col p-6 md:p-8 lg:col-span-7">
              <p className="font-mono text-xs text-brand">{c.label}</p>
              <h3 className="mt-3 text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[28px]">
                {c.title}
              </h3>
              <p className="mt-2 text-[15px] text-text-muted">
                {c.issuer} · {c.date}
              </p>
              <div className="mt-6">
                <ExternalLink href={c.verifyUrl} srHint={external} className="btn btn-primary">
                  {c.verifyCta}
                  <ArrowUpRight aria-hidden="true" className="nudge-ur size-4" strokeWidth={1.8} />
                </ExternalLink>
              </div>

              <p className="mt-9 font-mono text-xs text-text-muted">{c.coursesLabel}</p>
              <ol className="mt-3 divide-y divide-line border-t border-line">
                {c.courses.map((course, idx) => (
                  <li key={course.verifyUrl} className="flex items-start justify-between gap-4 py-2.5">
                    <span className="flex gap-3 text-[15px] text-text-soft">
                      <span className="font-mono text-xs leading-6 text-text-muted">{idx + 1}</span>
                      <span>
                        {course.title}
                        <span className="block text-sm text-text-muted">{course.date}</span>
                      </span>
                    </span>
                    <ExternalLink
                      href={course.verifyUrl}
                      srHint={`${course.title} ${external}`}
                      className="link-quiet shrink-0 text-sm"
                    >
                      {c.verify}
                      <ArrowUpRight aria-hidden="true" className="nudge-ur size-3.5" strokeWidth={1.8} />
                    </ExternalLink>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex items-center border-t border-line bg-ink-900 p-6 md:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
              {/* imagem ilustrativa; a verificação já é o botão acima (sem link duplicado no Tab) */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/certificado-data-engineering.webp"
                srcSet="/certificado-data-engineering-640.webp 640w, /certificado-data-engineering.webp 1210w"
                sizes="(min-width: 1024px) 420px, 90vw"
                width={1210}
                height={935}
                loading="lazy"
                decoding="async"
                alt={c.imageAlt}
                className="h-auto w-full rounded-lg border border-line opacity-90"
              />
            </div>
          </article>
        </Reveal>

        {t.readings.items.length > 0 ? (
          <Reveal className="mt-8">
            <h3 className="text-base font-semibold">{t.readings.title}</h3>
            <ul className="mt-3 grid gap-2 text-sm text-text-soft">
              {t.readings.items.map((r) => (
                <li key={r.title}>
                  <span className="text-text">{r.title}</span>, {r.author}
                  {r.note ? <span className="text-text-muted"> · {r.note}</span> : null}
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
