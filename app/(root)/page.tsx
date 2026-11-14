import Link from "next/link";
/**
 * Export estático não tem redirect no servidor: a raiz escolhe o idioma pelo
 * navegador e cai em /pt quando o JavaScript está desligado.
 */
const pick = `(function(){var l=(navigator.languages&&navigator.languages[0])||navigator.language||"";location.replace(/^pt/i.test(l)||!l?"/pt/":"/en/");})();`;

export default function RootPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: pick }} />
      <noscript>
        <meta httpEquiv="refresh" content="0; url=/pt/" />
      </noscript>
      <main className="container-page py-24">
        <p>
          <Link href="/pt/" className="text-brand underline">
            Português
          </Link>{" "}
          ·{" "}
          <Link href="/en/" className="text-brand underline">
            English
          </Link>
        </p>
      </main>
    </>
  );
}
