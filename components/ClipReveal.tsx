"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Revela o conteúdo de baixo para cima (clip-path), uma única vez ao entrar na tela.
 * A observação fica no wrapper: um alvo 100% recortado pode nunca contar como visível.
 */
export function ClipReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();
  return (
    <div ref={ref} className={className}>
      <motion.div
        data-reveal=""
        initial={reduce ? false : { clipPath: "inset(0% 0% 100% 0%)" }}
        animate={inView || reduce ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
        transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
