"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface Props {
  locale: Locale;
  nav: Dictionary["nav"];
  cv: string | null;
  /** caminho equivalente no outro idioma */
  altHref: string;
  /** "" na home; `/${locale}/` nas páginas internas, para as âncoras voltarem à home */
  anchorBase: string;
}

const SECTIONS = ["projetos", "sobre", "contato"] as const;

function Brand() {
  return <span className="text-[18px] font-semibold tracking-[-0.02em] text-text">Henrique Rocha</span>;
}

export function Header({ locale, nav, cv, altHref, anchorBase }: Props) {
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const labels = { projetos: nav.projects, sobre: nav.about, contato: nav.contact };
  const otherLang = locale === "pt" ? "en" : "pt-BR";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scroll-spy: só na home, onde as seções existem
  useEffect(() => {
    if (anchorBase) return;
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        setActive(SECTIONS.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [anchorBase]);

  // <dialog> nativo: showModal() prende o foco, Esc fecha e o resto da página fica inerte
  // ao fechar por um link, não devolver o foco ao botão: focar interromperia a rolagem até a seção
  const skipRestore = useRef(false);
  const openMenu = () => dialogRef.current?.showModal();
  const closeMenu = () => dialogRef.current?.close();
  const closeForLink = () => {
    skipRestore.current = true;
    dialogRef.current?.close();
  };
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      if (skipRestore.current) {
        skipRestore.current = false;
        return;
      }
      triggerRef.current?.focus();
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-ink-950/90 backdrop-blur-md transition-colors duration-300",
        scrolled ? "border-line" : "border-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <Link href={`/${locale}/`} className="link-quiet">
          <Brand />
          <span className="sr-only">, {nav.homeSuffix}</span>
        </Link>

        <nav aria-label={nav.label} className="hidden items-center gap-8 md:flex">
          {SECTIONS.map((id) => (
            <a
              key={id}
              href={`${anchorBase}#${id}`}
              aria-current={active === id ? "location" : undefined}
              className={cn(
                "relative py-3 text-[15px] text-text-muted transition-colors duration-200 hover:text-text",
                "after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:after:transition-none",
                active === id && "text-text after:scale-x-100",
              )}
            >
              {labels[id]}
            </a>
          ))}
          <Link href={altHref} hrefLang={otherLang} className="link-quiet font-mono text-[13px]">
            {nav.languageName}
            <span className="sr-only" lang={otherLang}>
              {" "}
              – {nav.switchLanguage}
            </span>
          </Link>
          {cv ? (
            <a href={cv} className="btn btn-secondary min-h-11 px-4 text-sm">
              {nav.cv}
            </a>
          ) : null}
        </nav>

        <button
          ref={triggerRef}
          type="button"
          aria-label={nav.openMenu}
          aria-haspopup="dialog"
          onClick={openMenu}
          className="-mr-2 inline-flex size-12 items-center justify-center rounded-lg text-text md:hidden"
        >
          <Menu aria-hidden="true" className="size-6" strokeWidth={1.6} />
        </button>

        <dialog ref={dialogRef} aria-label={nav.menuTitle} className="mobile-menu md:hidden">
          <div className="flex h-16 items-center justify-between border-b border-line pl-5 pr-3">
            <Brand />
            <button
              type="button"
              aria-label={nav.closeMenu}
              onClick={closeMenu}
              className="inline-flex size-12 items-center justify-center rounded-lg text-text"
            >
              <X aria-hidden="true" className="size-6" strokeWidth={1.6} />
            </button>
          </div>
          <nav aria-label={nav.label} className="px-5 pt-4">
            <ul>
              {SECTIONS.map((id) => (
                <li key={id}>
                  <a
                    href={`${anchorBase}#${id}`}
                    onClick={closeForLink}
                    className="flex min-h-[60px] items-center border-b border-line text-2xl font-medium tracking-[-0.01em] text-text"
                  >
                    {labels[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-3 px-5 pt-7">
            {cv ? (
              <a href={cv} className="btn btn-primary min-h-[52px]">
                {nav.cv}
              </a>
            ) : null}
            <Link href={altHref} hrefLang={otherLang} lang={otherLang} className="link-quiet text-base">
              {nav.switchLanguage}
            </Link>
          </div>
        </dialog>
      </div>
    </header>
  );
}
