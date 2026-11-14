export function Footer({ name, tagline }: { name: string; tagline: string }) {
  // export estático: o ano é o do build, refeito a cada deploy
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-2 py-8 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {year} {name}
        </span>
        <span className="font-mono text-xs">{tagline}</span>
      </div>
    </footer>
  );
}
