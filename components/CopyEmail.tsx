"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

/** Copia o e-mail e confirma com troca de ícone (150 ms) e aviso para leitor de tela. */
export function CopyEmail({ email, copy, copied }: { email: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const id = setTimeout(() => setDone(false), 1500);
    return () => clearTimeout(id);
  }, [done]);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={onCopy}
        aria-label={copy}
        className="relative inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-text-muted transition-colors hover:text-text active:scale-[0.97]"
      >
        <Copy
          aria-hidden="true"
          className="absolute size-4 transition-[opacity,transform] duration-150 ease-out"
          style={{ opacity: done ? 0 : 1, transform: done ? "scale(0.8)" : "scale(1)" }}
          strokeWidth={1.8}
        />
        <Check
          aria-hidden="true"
          className="absolute size-4 text-brand transition-[opacity,transform] duration-150 ease-out"
          style={{ opacity: done ? 1 : 0, transform: done ? "scale(1)" : "scale(0.8)" }}
          strokeWidth={2}
        />
      </button>
      <span role="status" className="sr-only">
        {done ? copied : ""}
      </span>
    </>
  );
}
