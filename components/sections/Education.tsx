import { ArrowUpRight, ExternalLink } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import type { Dictionary } from "@/content/types";
import { SectionHeading } from "./SectionHeading";

export function Education({ t, external }: { t: Dictionary["education"]; external: string }) {
  const c = t.certificate;
  return (
    <section id="formacao" aria-labelledby="h-form" className="border-t border-line py-20 md:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-6">
        <Reveal className="lg:col-span-4">
          <SectionHeading id="h-form" eyebrow={t.eyebrow} title={t.title} />
        </Reveal>

        <div className="grid gap-6 lg:col-span-8">
          <Reveal className="grid gap-6 sm:grid-cols-2">
            <article className="rounded-2xl border border-line bg-ink-800 p-6">
              <p className="font-mono text-xs text-brand">{t.degree.label}</p>
              <h3 className="mt-3 text-lg font-semibold">{t.degree.title}</h3>
              <p className="mt-1 text-sm text-text-muted">{t.degree.detail}</p>
            </article>
            <article className="rounded-2xl border border-line bg-ink-800 p-6">
              <p className="font-mono text-xs text-brand">{t.experience.label}</p>
              <h3 className="mt-3 text-lg font-semibold">{t.experience.title}</h3>
              <p className="mt-1 text-sm leading-[1.55] text-text-muted">
                {t.experience.org} · {t.experience.period}
              </p>
              <p className="mt-3 text-sm leading-[1.6] text-text-soft">{t.experience.detail}</p>
            </article>
          </Reveal>

          <Reveal>
            <article className="rounded-2xl border border-line bg-ink-800 p-6 md:p-8">
              <p className="font-mono text-xs text-brand">{c.label}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.01em] md:text-2xl">{c.title}</h3>
              <p className="mt-1 text-sm text-text-muted">
                {c.issuer} · {c.date}
              </p>
              <ol className="mt-6 divide-y divide-line border-t border-line">
                {c.courses.map((course, i) => (
                  <li
                    key={course.verifyUrl}
                    className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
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
                      className="link-quiet min-h-11 shrink-0 pl-7 text-sm sm:pl-0"
                    >
                      {c.verify}
                      <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
                    </ExternalLink>
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>

          <Reveal>
            <p className="text-sm leading-[1.6] text-text-muted">
              <span className="font-mono text-xs text-brand">{t.learning.label}</span>
              <span className="mx-2" aria-hidden="true">
                /
              </span>
              {t.learning.text}
            </p>
          </Reveal>

          {t.readings.items.length > 0 ? (
            <Reveal>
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
      </div>
    </section>
  );
}
