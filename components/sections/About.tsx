import Image from "next/image";
import { ClipReveal } from "@/components/ClipReveal";
import { Reveal } from "@/components/Reveal";
import type { Dictionary } from "@/content/types";
import foto from "@/public/foto-perfil.webp";
import { SectionHeading } from "./SectionHeading";

export function About({ t }: { t: Dictionary["about"] }) {
  return (
    <section id="sobre" aria-labelledby="h-sobre" className="border-t border-line py-20 md:py-28">
      <div className="container-page grid gap-12 md:grid-cols-12 md:gap-6">
        <Reveal className="md:col-span-7">
          <SectionHeading id="h-sobre" eyebrow={t.eyebrow} title={t.title} />
          <div className="mt-8 grid max-w-[640px] gap-5 text-[17px] leading-[1.7] text-text-soft md:text-lg">
            {t.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>

        {/* Moldura 3:4 do canvas, cantos 12 px, sem esticar */}
        <div className="md:col-span-4 md:col-start-9">
          <ClipReveal className="w-full max-w-[320px] md:ml-auto">
            <Image
              src={foto}
              alt={t.photoAlt}
              sizes="(min-width: 768px) 320px, 90vw"
              placeholder="blur"
              className="aspect-[3/4] h-auto w-full rounded-xl border border-line object-cover"
            />
          </ClipReveal>
        </div>
      </div>
    </section>
  );
}
