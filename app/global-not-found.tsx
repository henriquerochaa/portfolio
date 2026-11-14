import type { Metadata } from "next";
import Link from "next/link";
import { inter, jetbrains } from "@/lib/fonts";
import { en } from "@/content/en";
import { pt } from "@/content/pt";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 | Henrique Daniel da Rocha",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jetbrains.variable}`}>
      <body>
        <main id="conteudo" className="container-page flex min-h-dvh flex-col justify-center py-24">
          <p className="font-mono text-sm text-brand">404</p>
          <h1 className="mt-4 text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[56px]">
            {pt.notFound.title}
          </h1>
          <p className="mt-4 max-w-[520px] text-lg text-text-muted">{pt.notFound.text}</p>
          <p className="mt-2 max-w-[520px] text-text-muted" lang="en">
            {en.notFound.title}. {en.notFound.text}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/pt/" className="btn btn-primary">
              {pt.notFound.home}
            </Link>
            <Link href="/en/" lang="en" className="btn btn-secondary">
              {en.notFound.home}
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
