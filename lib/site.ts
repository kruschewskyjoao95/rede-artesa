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
   * E-mail de contato do projeto, usado no aviso de privacidade e no código de conduta.
   * Hoje é o e-mail público do perfil no GitHub de quem mantém; troque por um e-mail
   * próprio do projeto quando existir (veja docs/pendencias.md).
   */
  contactEmail: "joaokruschewsky@gmail.com",
  /** PENDENTE: URL do repositório no GitHub. Vazio = o rodapé não mostra o link. */
  repoUrl: "https://github.com/kruschewskyjoao95/rede-artesa",
} as const;
