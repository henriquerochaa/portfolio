import Image from "next/image";
import { ClipReveal } from "@/components/ClipReveal";
import { ArrowUpRight, ExternalLink } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import type { Dictionary } from "@/content/types";
import certificado from "@/public/certificado-data-engineering.webp";
import { SectionHeading } from "./SectionHeading";

export function Education({ t, external }: { t: Dictionary["education"]; external: string }) {
  const c = t.certificate;
  return (
    <section id="formacao" aria-labelledby="h-form" className="border-t border-line py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading id="h-form" eyebrow={t.eyebrow} title={t.title} />
        </Reveal>

        {/* Certificado profissional em destaque: imagem do certificado + verificação */}
        <Reveal className="mt-12">
          <article className="grid overflow-hidden rounded-2xl border border-line-hover bg-ink-800 lg:grid-cols-12">
            <div className="flex flex-col p-6 md:p-10 lg:col-span-6">
              <p className="font-mono text-xs text-brand">{c.label}</p>
              <h3 className="mt-4 text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[36px]">
                {c.title}
              </h3>
              <p className="mt-3 text-[15px] text-text-muted">
                {c.issuer} · {c.date}
              </p>
              <div className="mt-7">
                <ExternalLink href={c.verifyUrl} srHint={external} className="btn btn-primary">
                  {c.verifyCta}
                  <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.8} />
                </ExternalLink>
              </div>

              <p className="mt-10 font-mono text-xs text-text-muted">{c.coursesLabel}</p>
              <ol className="mt-3 divide-y divide-line border-t border-line">
                {c.courses.map((course, i) => (
                  <li
                    key={course.verifyUrl}
                    className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <span className="flex gap-3 text-[15px] text-text-soft">
                      <span className="font-mono text-xs leading-6 text-text-muted">{i + 1}</span>
                      <span>
                        {course.title}
                        <span className="ml-2 text-sm text-text-muted">{course.date}</span>
                      </span>
                    </span>
                    <ExternalLink
                      href={course.verifyUrl}
                      srHint={`${course.title} ${external}`}
                      className="link-quiet shrink-0 pl-7 text-sm sm:pl-0"
                    >
                      {c.verify}
                      <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
                    </ExternalLink>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex items-center border-t border-line bg-ink-900 p-6 md:p-10 lg:col-span-6 lg:border-l lg:border-t-0">
              <ClipReveal className="w-full">
              <a
                href={c.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full overflow-hidden rounded-lg border border-line transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Image
                  src={certificado}
                  alt={c.imageAlt}
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="h-auto w-full"
                />
                <span className="sr-only"> {external}</span>
              </a>
              </ClipReveal>
            </div>
          </article>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-2xl border border-line bg-ink-800 p-6">
              <p className="font-mono text-xs text-brand">{t.degree.label}</p>
              <h3 className="mt-3 text-lg font-semibold">{t.degree.title}</h3>
              <p className="mt-1 text-sm text-text-muted">{t.degree.detail}</p>
            </article>
          </Reveal>
          <Reveal delay={0.06}>
            <article className="h-full rounded-2xl border border-line bg-ink-800 p-6">
              <p className="font-mono text-xs text-brand">{t.experience.label}</p>
              <h3 className="mt-3 text-lg font-semibold">{t.experience.title}</h3>
              <p className="mt-1 text-sm leading-[1.55] text-text-muted">
                {t.experience.org} · {t.experience.period}
              </p>
              <p className="mt-3 text-sm leading-[1.6] text-text-soft">{t.experience.detail}</p>
            </article>
          </Reveal>
        </div>

        <Reveal className="mt-8">
          <p className="text-sm leading-[1.6] text-text-muted">
            <span className="font-mono text-xs text-brand">{t.learning.label}</span>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            {t.learning.text}
          </p>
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
