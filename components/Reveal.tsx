"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Revelação no scroll sem biblioteca: CSS faz a transição, um IntersectionObserver
 * marca data-shown uma única vez. O estado oculto só vale com a classe .js no <html>
 * (posta por script inline no <head>), então o conteúdo nunca fica invisível sem JS.
 */
function useReveal<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.shown = "";
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return ref;
}

type Tag = "div" | "section" | "article";

/** Scroll reveal: fade + 16px, uma vez (480 ms). */
export function Reveal({
  children,
  className,
  delay = 0,
  as: As = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: Tag;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <As
      ref={ref}
      data-reveal=""
      className={className}
      style={delay ? ({ "--d": `${delay}s` } as React.CSSProperties) : undefined}
    >
      {children}
    </As>
  );
}

/** Grid escalonado: os itens surgem com 65 ms entre si quando o grupo aparece. */
export function StaggerGroup({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLUListElement>(0.1);
  return (
    <ul ref={ref} data-stagger="" className={className}>
      {children}
    </ul>
  );
}

export function StaggerItem({
  children,
  className,
  index,
}: {
  children: ReactNode;
  className?: string;
  index: number;
}) {
  return (
    <li className={className} style={{ "--i": index } as React.CSSProperties}>
      {children}
    </li>
  );
}

/** Revela de baixo para cima (clip-path), uma vez. Sem clip residual depois da animação. */
export function ClipReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>(0.3);
  return (
    <div ref={ref} data-clip="" className={className}>
      {children}
    </div>
  );
}
