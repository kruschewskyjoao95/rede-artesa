import type { Metadata, Viewport } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import CategoriasNav from "@/components/CategoriasNav";
import { SITE } from "@/lib/site";
import "./globals.css";

/**
 * Fontes servidas pelo próprio projeto: nenhuma requisição sai para o Google
 * e nenhum arquivo traz um conjunto de caracteres que o português não usa.
 * "latin" cobre toda a ortografia de pt-BR (U+0000-00FF).
 */
const bitter = localFont({
  src: "./fontes/bitter-latin-var.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--fonte-bitter",
  fallback: ["Georgia", "serif"],
});

const publicSans = localFont({
  src: "./fontes/public-sans-latin-var.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--fonte-public-sans",
  fallback: ["system-ui", "sans-serif"],
});

/**
 * Endereço público do site. O Open Graph e o Twitter card precisam de URLs
 * absolutas para o link aparecer com imagem quando alguém compartilha.
 * Em desenvolvimento cai no localhost; em produção, defina
 * NEXT_PUBLIC_SITE_URL (ver README).
 */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — rede social para artesãs`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE.name,
    title: `${SITE.name} — rede social para artesãs`,
    description: SITE.description,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — rede social para artesãs`,
    description: SITE.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#33291f",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${bitter.variable} ${publicSans.variable}`}>
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>

        <header className="banda">
          <div className="container banda__interior">
            <Link className="marca" href="/">
              {SITE.name}
            </Link>
            <CategoriasNav />
            <div className="banda__acoes">
              <Link className="botao botao--papel" href="/#criar">
                Criar pergunta
              </Link>
            </div>
          </div>
        </header>

        <main id="conteudo">{children}</main>

        <footer className="rodape">
          <div className="container">
            <p>
              A {SITE.name} é um projeto comunitário em construção. O fórum
              ainda não está aberto.
            </p>
            <ul>
              <li>
                <Link href="/privacidade">Aviso de privacidade</Link>
              </li>
              {SITE.repoUrl ? (
                <li>
                  <a href={SITE.repoUrl}>Código no GitHub</a>
                </li>
              ) : null}
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
