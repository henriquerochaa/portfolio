import { ArrowUpRight, Download, ExternalLink, Mail } from "@/components/icons";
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
      <Reveal className="container-page">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2
          id="h-cont"
          className="mt-4 text-[34px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[56px]"
        >
          {t.title}
        </h2>
        <p className="mt-5 max-w-[600px] text-[17px] leading-[1.65] text-text-muted md:text-lg">
          {t.lead}
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <a href={`mailto:${links.email}`} className="btn btn-primary">
            <Mail aria-hidden="true" className="size-4" strokeWidth={1.8} />
            {t.email}
          </a>
          <ExternalLink href={links.linkedin} srHint={external} className="btn btn-secondary">
            {t.linkedin}
            <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.8} />
          </ExternalLink>
          <ExternalLink href={links.github} srHint={external} className="btn btn-secondary">
            {t.github}
            <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.8} />
          </ExternalLink>
          {cv ? (
            <a href={cv} className="btn btn-secondary">
              {t.cv}
              <Download aria-hidden="true" className="size-4" strokeWidth={1.8} />
            </a>
          ) : null}
        </div>
        <p className="mt-6 font-mono text-sm text-text-muted">{links.email}</p>
      </Reveal>
    </section>
  );
}
