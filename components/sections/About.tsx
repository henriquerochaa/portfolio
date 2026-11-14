import Image from "next/image";
import { ClipReveal, Reveal } from "@/components/Reveal";
import type { Dictionary } from "@/content/types";
import foto from "@/public/foto-perfil.webp";
import { SectionHeading } from "./SectionHeading";

export function About({ t }: { t: Dictionary["about"] }) {
  return (
    <section id="sobre" aria-labelledby="h-sobre" className="border-t border-line py-20 md:py-24">
      <div className="container-page grid gap-10 md:grid-cols-12 md:gap-6">
        <Reveal className="md:col-span-7">
          <SectionHeading id="h-sobre" eyebrow={t.eyebrow} title={t.title} />
          <div className="mt-8 grid max-w-[640px] gap-5 text-base leading-[1.7] text-text-soft md:text-lg">
            {t.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <p className="mt-8 max-w-[600px] border-l-2 border-brand pl-5 text-xl font-medium leading-[1.45] text-text md:text-[22px]">
            {t.goal}
          </p>
        </Reveal>

        {/* Moldura 3:4 do canvas, cantos 12 px, sem esticar; menor no celular */}
        <div className="order-first md:order-none md:col-span-4 md:col-start-9">
          <ClipReveal className="w-full max-w-[200px] md:ml-auto md:max-w-[300px]">
            <Image
              src={foto}
              alt={t.photoAlt}
              sizes="(min-width: 768px) 300px, 200px"
              placeholder="blur"
              className="aspect-[3/4] h-auto w-full rounded-xl border border-line object-cover"
            />
          </ClipReveal>
        </div>
      </div>
    </section>
  );
}
