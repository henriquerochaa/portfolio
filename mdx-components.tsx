import type { MDXComponents } from "mdx/types";

function slugify(children: React.ReactNode): string {
  return String(children)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const components: MDXComponents = {
  h2: ({ children }) => (
    <h2
      id={slugify(children)}
      className="mt-16 scroll-mt-24 border-t border-line pt-10 text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] first:mt-0 first:border-t-0 first:pt-0 md:text-[30px]"
    >
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="mt-8 text-lg font-semibold text-text">{children}</h3>,
  p: ({ children }) => (
    <p className="mt-4 max-w-[68ch] text-[17px] leading-[1.7] text-text-soft">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mt-4 grid max-w-[68ch] list-disc gap-2 pl-5 text-[17px] leading-[1.65] text-text-soft marker:text-text-muted">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-4 grid max-w-[68ch] list-decimal gap-2 pl-5 text-[17px] leading-[1.65] text-text-soft marker:font-mono marker:text-sm marker:text-text-muted">
      {children}
    </ol>
  ),
  strong: ({ children }) => <strong className="font-semibold text-text">{children}</strong>,
  a: ({ href, children }) => {
    const external = typeof href === "string" && href.startsWith("http");
    return (
      <a
        href={href}
        className="text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  },
  table: ({ children }) => (
    <div className="mt-6 overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">{children}</table>
    </div>
  ),
  // o GFM passa o alinhamento das colunas (---:) via style; manter para números à direita
  th: ({ children, style }) => (
    <th
      style={style}
      className="border-b border-line bg-ink-800 px-4 py-3 font-mono text-xs font-normal text-text-muted"
    >
      {children}
    </th>
  ),
  td: ({ children, style }) => (
    <td style={style} className="border-b border-line px-4 py-3 align-top text-text-soft tabular-nums">
      {children}
    </td>
  ),
  pre: ({ children }) => (
    <pre className="mt-6 max-w-full overflow-x-auto rounded-xl border border-line bg-ink-900 p-5 font-mono text-[13px] leading-[1.7] text-text-soft [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-[13px]">
      {children}
    </pre>
  ),
  code: ({ children }) => (
    <code className="rounded bg-ink-850 px-1.5 py-0.5 font-mono text-[0.88em] text-text-soft">
      {children}
    </code>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
