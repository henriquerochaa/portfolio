"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  NODE_H,
  NODE_W,
  diagrams,
  type DiagramEdge,
  type DiagramId,
  type DiagramNode,
} from "@/content/diagrams";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface Props {
  id: DiagramId;
  locale: Locale;
  title: string;
  hint: string;
}

function edgePath(a: DiagramNode, b: DiagramNode, edge: DiagramEdge): string {
  // conexão de controle vinda de baixo (ex.: Airflow) sobe até a base do nó
  if (edge.kind === "control" && a.y > b.y + NODE_H) {
    const sy = a.y - NODE_H / 2;
    const ty = b.y + NODE_H / 2;
    const my = (sy + ty) / 2;
    return `M${a.x} ${sy} C${a.x} ${my} ${b.x} ${my} ${b.x} ${ty}`;
  }
  const sx = a.x + NODE_W / 2;
  const tx = b.x - NODE_W / 2;
  if (a.y === b.y) return `M${sx} ${a.y} L${tx} ${b.y}`;
  const mx = (sx + tx) / 2;
  return `M${sx} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${tx} ${b.y}`;
}

const nodeBase =
  "rounded-[10px] border bg-ink-800 transition-[border-color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:active:scale-100";

export function PipelineDiagram({ id, locale, title, hint }: Props) {
  const diagram = diagrams[id];
  const byId = new Map(diagram.nodes.map((n) => [n.id, n]));
  const depth = new Map(diagram.order.map((nid, i) => [nid, i]));
  const [selected, setSelected] = useState(diagram.order[0]);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const panelId = useId();
  const markerId = `${useId()}-arrow`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.15,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const current = byId.get(selected)!;
  const { w, h } = diagram.viewBox;
  const isLinked = (e: DiagramEdge) => e.from === selected || e.to === selected;

  const toneClass = (n: DiagramNode, active: boolean) =>
    active
      ? "border-brand bg-[#18202A]"
      : n.tone === "accent"
        ? "border-[#4B6177] hover:border-brand"
        : n.tone === "muted"
          ? "border-dashed border-line-strong hover:border-brand"
          : "border-line-strong hover:border-brand";

  return (
    <figure
      ref={ref}
      data-inview={inView}
      className="not-prose my-10 rounded-2xl border border-line bg-ink-900 p-5 md:p-7"
    >
      <figcaption className="mb-5 flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
        <span className="text-base font-semibold text-text">{title}</span>
        <span className="text-sm text-text-muted">{hint}</span>
      </figcaption>

      {/* ligações descritas em texto para leitores de tela (o SVG é decorativo) */}
      <ul className="sr-only">
        {diagram.edges.map((e) => (
          <li key={`${e.from}-${e.to}`}>
            {byId.get(e.from)!.label[locale]} → {byId.get(e.to)!.label[locale]}
            {e.label ? ` (${e.label[locale]})` : ""}
          </li>
        ))}
      </ul>

      <div role="group" aria-label={title}>
        {/* Desktop: diagrama em SVG com nós clicáveis */}
        <div className="hidden md:block">
          <div className="relative w-full" style={{ aspectRatio: `${w} / ${h}` }}>
            <svg
              viewBox={`0 0 ${w} ${h}`}
              className="absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id={markerId}
                  viewBox="0 0 8 8"
                  refX="7"
                  refY="4"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto-start-reverse"
                >
                  <path d="M0 0 L8 4 L0 8 z" fill="#5A6674" />
                </marker>
              </defs>
              {diagram.edges.map((e) => {
                const a = byId.get(e.from)!;
                const b = byId.get(e.to)!;
                const d = edgePath(a, b, e);
                const linked = isLinked(e);
                return (
                  <g key={`${e.from}-${e.to}`}>
                    <path
                      d={d}
                      fill="none"
                      stroke={linked ? "#83A9C7" : "#3A4552"}
                      strokeWidth={linked ? 1.75 : 1.25}
                      strokeDasharray={e.kind === "control" ? "4 5" : undefined}
                      markerEnd={`url(#${markerId})`}
                      style={{ transition: "stroke 200ms ease" }}
                    />
                    {e.kind !== "control" && (
                      <path
                        d={d}
                        fill="none"
                        stroke="#9BBAD3"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        className="flow-signal"
                        // o pulso começa na origem e se propaga etapa a etapa
                        style={{ animationDelay: `${-(depth.get(e.from) ?? 0) * 0.45}s` }}
                      />
                    )}
                    {e.label && (
                      <text
                        x={b.x - NODE_W / 2 - 46}
                        y={b.y - 9}
                        fontSize="13"
                        fill="#9BA4AF"
                        fontFamily="var(--font-jetbrains), monospace"
                      >
                        {e.label[locale]}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
            {diagram.nodes.map((n) => {
              const active = n.id === selected;
              return (
                <button
                  key={n.id}
                  type="button"
                  aria-pressed={active}
                  aria-controls={panelId}
                  onClick={() => setSelected(n.id)}
                  className={cn(
                    nodeBase,
                    "absolute flex flex-col items-center justify-center gap-0.5 px-1.5 text-center",
                    toneClass(n, active),
                  )}
                  style={{
                    left: `${((n.x - NODE_W / 2) / w) * 100}%`,
                    top: `${((n.y - NODE_H / 2) / h) * 100}%`,
                    width: `${(NODE_W / w) * 100}%`,
                    height: `${(NODE_H / h) * 100}%`,
                  }}
                >
                  <span className="text-[14px] font-medium leading-tight text-text">
                    {n.label[locale]}
                  </span>
                  <span className="font-mono text-[12px] leading-tight text-text-muted">
                    {n.sub[locale]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile: mesma arquitetura em leitura vertical */}
        <ol className="flex flex-col md:hidden">
          {diagram.order.map((nid, i) => {
            const n = byId.get(nid)!;
            const active = nid === selected;
            return (
              <li key={nid} className="flex flex-col items-stretch">
                {i > 0 && <span aria-hidden="true" className="mx-auto h-4 w-px bg-line-strong" />}
                <button
                  type="button"
                  aria-pressed={active}
                  aria-controls={panelId}
                  onClick={() => setSelected(nid)}
                  className={cn(
                    nodeBase,
                    "flex min-h-12 items-center justify-between gap-3 px-4 py-2 text-left",
                    active ? "border-brand" : "border-line-strong",
                  )}
                >
                  <span className="text-sm font-medium text-text">{n.label[locale]}</span>
                  <span className="font-mono text-xs text-text-muted">{n.sub[locale]}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div
        id={panelId}
        aria-live="polite"
        aria-atomic="true"
        className="mt-6 rounded-xl border border-line bg-ink-800 p-5"
      >
        <div key={selected} className="panel-in">
          <p className="font-mono text-xs text-brand">{current.label[locale]}</p>
          <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-text-soft">
            {current.responsibility[locale]}
          </p>
        </div>
      </div>
      <p className="mt-3 font-mono text-xs text-text-muted">{diagram.source[locale]}</p>
    </figure>
  );
}
