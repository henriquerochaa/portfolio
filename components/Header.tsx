"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { Dictionary } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface Props {
  locale: Locale;
  nav: Dictionary["nav"];
  cv: string | null;
  /** caminho equivalente no outro idioma */
  altHref: string;
  /** "" na home; `/${locale}` nas páginas internas, para as âncoras voltarem à home */
  anchorBase: string;
}

const SECTIONS = ["projetos", "sobre", "contato"] as const;

function Brand() {
  return (
    <span className="text-[20px] font-semibold tracking-[-0.02em] text-text">
      HD<span className="font-normal text-text-muted">Engineering</span>
    </span>
  );
}

export function Header({ locale, nav, cv, altHref, anchorBase }: Props) {
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const labels = { projetos: nav.projects, sobre: nav.about, contato: nav.contact };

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
        // nenhuma seção na faixa central (ex.: hero, competências): nenhum item ativo
        setActive(SECTIONS.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [anchorBase]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-ink-950/90 backdrop-blur-md transition-colors duration-300",
        scrolled ? "border-line" : "border-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <Link href={`/${locale}`} aria-label={nav.home} className="link-quiet">
          <Brand />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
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
          <Link
            href={altHref}
            hrefLang={locale === "pt" ? "en" : "pt-BR"}
            aria-label={nav.switchLanguage}
            className="link-quiet font-mono text-[13px]"
          >
            {nav.languageName}
          </Link>
          {cv ? (
            <a href={cv} className="btn btn-secondary min-h-11 px-4 text-sm">
              {nav.cv}
            </a>
          ) : null}
        </nav>

        <Sheet>
          <SheetTrigger
            render={
              <button
                type="button"
                aria-label={nav.openMenu}
                className="-mr-2 inline-flex size-12 items-center justify-center rounded-lg text-text md:hidden"
              />
            }
          >
            <Menu aria-hidden="true" className="size-6" strokeWidth={1.6} />
          </SheetTrigger>
          <SheetContent
            side="top"
            showCloseButton={false}
            className="gap-0 border-none bg-ink-950 p-0 data-[side=top]:h-dvh"
          >
            <div className="flex h-16 items-center justify-between border-b border-line pl-5 pr-3">
              <SheetTitle className="sr-only">{nav.menuTitle}</SheetTitle>
              <Brand />
              <SheetClose
                render={
                  <button
                    type="button"
                    aria-label={nav.closeMenu}
                    className="inline-flex size-12 items-center justify-center rounded-lg text-text"
                  />
                }
              >
                <X aria-hidden="true" className="size-6" strokeWidth={1.6} />
              </SheetClose>
            </div>
            <nav aria-label="Principal" className="px-5 pt-4">
              <ul>
                {SECTIONS.map((id) => (
                  <li key={id}>
                    <SheetClose
                      render={
                        <a
                          href={`${anchorBase}#${id}`}
                          className="flex min-h-[60px] items-center border-b border-line text-2xl font-medium tracking-[-0.01em] text-text"
                        />
                      }
                    >
                      {labels[id]}
                    </SheetClose>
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
              <Link
                href={altHref}
                hrefLang={locale === "pt" ? "en" : "pt-BR"}
                className="link-quiet text-base"
              >
                {nav.switchLanguage}
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
