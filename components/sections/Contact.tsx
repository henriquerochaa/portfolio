import { ArrowUpRight, Download, ExternalLink, Mail } from "@/components/icons";
import { CopyEmail } from "@/components/CopyEmail";
import { Reveal } from "@/components/Reveal";
import type { Dictionary } from "@/content/types";
import { links } from "@/lib/site";

export function Contact({
  t,
  cv,
  external,
}: {
  t: Dictionary["contact"];
  cv: string | null;
  external: string;
}) {
  return (
    <section id="contato" aria-labelledby="h-cont" className="border-t border-line py-20 md:py-28">
      <Reveal className="container-page grid gap-12 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-7">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2
            id="h-cont"
            className="mt-4 text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[48px]"
          >
            {t.title}
          </h2>
          <p className="mt-5 max-w-[560px] text-base leading-[1.65] text-text-muted md:text-lg">{t.lead}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a href={`mailto:${links.email}`} className="btn btn-primary">
              <Mail aria-hidden="true" className="size-4" strokeWidth={1.8} />
              {t.email}
            </a>
            <ExternalLink href={links.linkedin} srHint={external} className="btn btn-secondary">
              {t.linkedin}
              <ArrowUpRight aria-hidden="true" className="nudge-ur size-4" strokeWidth={1.8} />
            </ExternalLink>
            {cv ? (
              <a href={cv} className="btn btn-secondary">
                {t.cv}
                <Download aria-hidden="true" className="size-4" strokeWidth={1.8} />
              </a>
            ) : null}
          </div>
        </div>

        <dl className="divide-y divide-line self-end border-y border-line text-[15px] md:col-span-5">
          <div className="flex min-h-14 items-center justify-between gap-4 py-2">
            <dt className="font-mono text-xs text-text-muted">{t.channels.email}</dt>
            <dd className="flex items-center gap-2 text-text">
              <span className="break-all">{links.email}</span>
              <CopyEmail email={links.email} copy={t.copy} copied={t.copied} />
            </dd>
          </div>
          <div className="flex min-h-14 items-center justify-between gap-4 py-2">
            <dt className="font-mono text-xs text-text-muted">{t.channels.linkedin}</dt>
            <dd>
              <ExternalLink href={links.linkedin} srHint={external} className="link-quiet text-text">
                in/henrique-daniel-rocha
                <ArrowUpRight aria-hidden="true" className="nudge-ur size-3.5" strokeWidth={1.8} />
              </ExternalLink>
            </dd>
          </div>
          <div className="flex min-h-14 items-center justify-between gap-4 py-2">
            <dt className="font-mono text-xs text-text-muted">{t.channels.github}</dt>
            <dd>
              <ExternalLink href={links.github} srHint={external} className="link-quiet text-text">
                henriquerochaa
                <ArrowUpRight aria-hidden="true" className="nudge-ur size-3.5" strokeWidth={1.8} />
              </ExternalLink>
            </dd>
          </div>
          <div className="flex min-h-14 items-center justify-between gap-4 py-2">
            <dt className="font-mono text-xs text-text-muted">{t.channels.location}</dt>
            <dd className="text-right text-text-soft">{t.location}</dd>
          </div>
        </dl>
      </Reveal>
    </section>
  );
}
