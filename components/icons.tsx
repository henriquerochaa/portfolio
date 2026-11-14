import { ArrowDown, ArrowRight, ArrowUpRight, Download, Mail } from "lucide-react";

export { ArrowDown, ArrowRight, ArrowUpRight, Download, Mail };

/** Link externo com aviso para leitor de tela e rel seguro. */
export function ExternalLink({
  href,
  children,
  className,
  srHint,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  srHint: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> {srHint}</span>
    </a>
  );
}
