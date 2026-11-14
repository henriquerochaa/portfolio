import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import type { Dictionary } from "@/content/types";
import foto from "@/public/foto-perfil.png";
import { SectionHeading } from "./SectionHeading";

export function About({ t }: { t: Dictionary["about"] }) {
  return (
    <section id="sobre" aria-labelledby="h-sobre" className="border-t border-line py-20 md:py-28">
      <div className="container-page grid gap-12 md:grid-cols-12 md:gap-6">
        <Reveal className="md:col-span-8 lg:col-span-7">
          <SectionHeading id="h-sobre" eyebrow={t.eyebrow} title={t.title} />
          <div className="mt-8 grid max-w-[640px] gap-5 text-[17px] leading-[1.7] text-text-soft md:text-lg">
            {t.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>

        {/* Moldura estreita no formato da foto (156×366), exibida no tamanho nativo, sem ampliar */}
        <Reveal delay={0.08} className="md:col-span-4 md:col-start-9 lg:col-start-10">
          <div className="relative h-[340px] w-[156px] overflow-hidden rounded-xl border border-line bg-ink-800 md:ml-auto">
            <Image
              src={foto}
              alt={t.photoAlt}
              width={156}
              height={366}
              sizes="156px"
              className="h-[366px] w-[156px] max-w-none object-cover object-top"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
