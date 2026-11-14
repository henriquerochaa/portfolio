# Portfólio — Henrique Daniel da Rocha

Site pessoal com foco em Engenharia de Dados. Estático, em português e inglês (`/pt` e `/en`).

**Stack:** Next.js 15 (App Router, `output: "export"`) · TypeScript · Tailwind CSS 4 · Lucide · MDX · Vercel. Animações em CSS + IntersectionObserver (sem biblioteca), menu mobile em `<dialog>` nativo.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # gera o site estático em out/
npm run lint
```

## Onde editar o conteúdo

| O quê | Arquivo |
|---|---|
| Textos da home, competências, formação, contato | `content/pt.ts` e `content/en.ts` |
| Estudos de caso | `content/projects/<projeto>.<idioma>.mdx` |
| Diagramas de arquitetura (nós, ligações, responsabilidades) | `content/diagrams/index.ts` |
| Leituras técnicas (bloco oculto enquanto a lista estiver vazia) | `education.readings.items` em `content/*.ts` |
| Tema (cores, fontes, animações) | `app/globals.css` |
| Imagem de compartilhamento (LinkedIn/WhatsApp) | `public/og/pt.png` e `public/og/en.png` |

## Currículo

Coloque `public/cv-pt.pdf` e `public/cv-en.pdf`. Os botões de currículo só aparecem quando o arquivo existe no momento do build.

## Deploy

Conecte o repositório na Vercel (framework detectado automaticamente). Endereço atual: https://portfolio-pi-beige-95.vercel.app (padrão em `lib/i18n.ts`). Se trocar de domínio, defina `NEXT_PUBLIC_SITE_URL` na Vercel ou atualize esse padrão.

## Referências de design

`design-portfolio/` guarda os artboards do canvas original do claude.ai. Eles definem o visual; a estrutura e os textos seguem o documento de posicionamento.
