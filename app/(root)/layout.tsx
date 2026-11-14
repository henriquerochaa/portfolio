import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Henrique Daniel da Rocha",
  robots: { index: false },
};

export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
