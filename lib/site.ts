/**
 * Dados institucionais do projeto em um único lugar.
 * O cabeçalho, o rodapé, os metadados e o aviso de privacidade leem daqui.
 */
export const SITE = {
  /** Nome de trabalho. Troque quando o nome definitivo for decidido (veja docs/pendencias.md). */
  name: "Rede Artesã",
  tagline:
    "Um espaço seguro e colaborativo onde artesãs se ajudam, compartilham conhecimento e constroem laços.",
  description:
    "Comunidade online para artesãs brasileiras: um fórum calmo e moderado para tirar dúvidas, mostrar o trabalho e encontrar apoio.",
  /**
   * PENDENTE: e-mail de contato do projeto, exigido pelo aviso de privacidade e pelo código de conduta.
   * Enquanto estiver vazio, a página de privacidade mostra um aviso de rascunho.
   */
  contactEmail: "",
  /** PENDENTE: URL do repositório no GitHub. Vazio = o rodapé não mostra o link. */
  repoUrl: "https://github.com/kruschewskyjoao95/rede-artesa",
} as const;
