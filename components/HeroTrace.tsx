import type { Dictionary } from "@/content/types";

/**
 * Traço do pipeline no hero: um sinal desce pela linha e acende cada etapa ao passar.
 * CSS puro (sem JS); com prefers-reduced-motion fica estático.
 */
export function HeroTrace({ t }: { t: Dictionary["hero"]["trace"] }) {
  return (
    <figure className="hero-trace" aria-label={t.label}>
      <figcaption className="font-mono text-xs text-text-muted">{t.label}</figcaption>
      <ol className="relative mt-6 grid gap-5 pl-7">
        <span aria-hidden="true" className="trace-line" />
        <span aria-hidden="true" className="trace-dot" />
        {t.stages.map((s, i) => (
          <li
            key={s.name}
            className="trace-stage"
            style={{ "--s": i } as React.CSSProperties}
          >
            <span aria-hidden="true" className="trace-node" />
            <span className="block text-[15px] font-medium">{s.name}</span>
            <span className="block text-[13px] leading-snug text-text-muted">{s.note}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
