"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/types";

/**
 * Traço do pipeline no hero: um sinal desce pela linha e acende cada etapa ao passar.
 * A animação é CSS (3 ciclos); este componente só a pausa quando sai da tela.
 */
export function HeroTrace({ t }: { t: Dictionary["hero"]["trace"] }) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure ref={ref} data-inview={inView} className="hero-trace">
      <figcaption className="font-mono text-xs text-text-muted">{t.label}</figcaption>
      <ol className="relative mt-6 grid gap-5 pl-7">
        <span aria-hidden="true" className="trace-line" />
        <span aria-hidden="true" className="trace-dot" />
        {t.stages.map((s, i) => (
          <li key={s.name} className="trace-stage" style={{ "--s": i } as React.CSSProperties}>
            <span aria-hidden="true" className="trace-node" />
            <span className="block text-[15px] font-medium">{s.name}</span>
            <span className="block text-[13px] leading-snug text-text-muted">{s.note}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
