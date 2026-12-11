import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — rede social para artesãs`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
};

export const viewport: Viewport = {
  themeColor: "#1f5f4a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>

        <header className="site-header">
          <div className="container header-inner">
            <Link className="brand" href="/">
              {SITE.name}
            </Link>
            <nav aria-label="Principal">
              <ul className="nav-list">
                <li>
                  <Link href="/#sobre">Sobre</Link>
                </li>
                <li>
                  <Link href="/#lista">Lista de espera</Link>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        <main id="conteudo">{children}</main>

        <footer className="site-footer">
          <div className="container">
            <p>
              A {SITE.name} é um projeto comunitário em construção. O fórum ainda
              não está aberto.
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
