# 🧵 Rede Artesã — rede social para artesãs

> Um espaço seguro e colaborativo onde artesãs se ajudam, compartilham conhecimento e constroem laços.

[![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue)](./LICENSE)

## 📌 Sobre o projeto

Muitas artesãs brasileiras enfrentam desafios como baixa inclusão digital, dificuldades de precificação, isolamento profissional e acesso limitado a mercados e redes de apoio. As redes sociais generalistas são barulhentas e pouco focadas nas necessidades específicas desse público.

A **Rede Artesã** nasce para preencher essa lacuna: uma rede social de nicho, com a lógica de um fórum comunitário, onde artesãs podem:

- tirar dúvidas sobre técnicas, materiais e precificação;
- compartilhar seus trabalhos e processos criativos;
- curtir o trabalho de outras artesãs e acompanhar as que você segue;
- fazer amizades e construir uma rede de apoio profissional;
- aprender juntas, em um ambiente seguro e moderado.

O projeto é open source e se inspira em iniciativas como a **Sawaka — Artisans Social Network** e a **Confraria da Arte**, que mostram o poder de plataformas dedicadas a conectar artesãos e suas comunidades.

> O nome "Rede Artesã" é provisório. Veja [docs/pendencias.md](./docs/pendencias.md).

## 🧭 Em que ponto estamos

O projeto está na **Fase 1 — Fundação e Validação** do [roadmap](./ROADMAP.md). O fórum ainda não funciona: não há banco nem login. O que existe hoje é a direção visual e a forma como o fórum vai ser — a lista de perguntas e a página de uma pergunta, com perguntas de exemplo escritas à mão.

O produto é uma **comunidade**: fórum com perfis, curtidas e rede de conexões, já com moderação, denúncia e bloqueio. A página inicial é a porta de entrada da Fase 1 — a lista de perguntas que mostra o fórum como ele vai ser, e a lista de espera que permite validar antes de construir.

| O que já existe                                                                                      | Onde                                                                             |
| ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Roadmap com fases, marcos e critérios de sucesso                                                     | [ROADMAP.md](./ROADMAP.md)                                                       |
| Decisão de stack (Next.js + Supabase)                                                                | [docs/adr/0001-stack.md](./docs/adr/0001-stack.md)                               |
| Modelo de dados do MVP (usuárias, tópicos, comentários, curtidas, seguimentos, bloqueios, denúncias) | [docs/adr/0002-modelo-dados.md](./docs/adr/0002-modelo-dados.md)                 |
| Sistema de design do fórum (tokens, componentes e regras)                                            | [DESIGN.md](./DESIGN.md)                                                         |
| Roteiro e modelos para as entrevistas com artesãs                                                    | [docs/pesquisa/](./docs/pesquisa/)                                               |
| Fórum com direção visual, lista de perguntas, página de pergunta e lista de espera                   | `app/`                                                                           |
| Guia de contribuição e código de conduta                                                             | [CONTRIBUTING.md](./CONTRIBUTING.md), [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) |

O que falta na Fase 1: realizar as entrevistas, configurar o Supabase, publicar o site e coletar os primeiros e-mails.

## ✨ O que será construído

| Funcionalidade                      | Descrição                                                                                     | Fase |
| ----------------------------------- | --------------------------------------------------------------------------------------------- | ---- |
| **Privacidade e LGPD no cadastro**  | Política de privacidade, termos de uso, consentimento e exclusão de conta                     | 2    |
| **Perfil de artesã**                | Foto, bio, especialidades (crochê, cerâmica, bordado etc.) e links para redes sociais ou loja | 2    |
| **Fórum de discussão**              | Perguntas e respostas organizadas por categorias temáticas                                    | 2    |
| **Curtir**                          | Reação em perguntas e respostas                                                               | 2    |
| **Seguir**                          | Seguir outras artesãs e listar o conteúdo de quem se segue                                    | 2    |
| **Bloqueio, moderação e denúncias** | Bloqueio entre artesãs, denúncia de conteúdo e de perfil e fila de moderação                  | 2    |
| **Busca**                           | Pesquisa por palavras-chave em perguntas e respostas                                          | 2    |
| **Feed de atividades**              | Página inicial com perguntas recentes, populares e de quem você segue                         | 3    |
| **Mensagens diretas**               | Conversas privadas, com bloqueio e denúncia                                                   | 3    |
| **Notificações**                    | Avisos de respostas, menções e mensagens                                                      | 3    |
| **Selos de participação**           | Distinções por colaboração (ex.: "Primeira Ajuda", "Artesã Ativa")                            | 3    |

A lista completa de fases e entregáveis está no [ROADMAP.md](./ROADMAP.md).

## 🛡️ Princípios

- **Espaço seguro:** denúncia, bloqueio e moderação vêm antes de qualquer funcionalidade social.
- **Privacidade desde o início:** coleta mínima, finalidade explícita e exclusão de conta antes do lançamento.
- **Acessibilidade e inclusão digital:** páginas leves, que funcionam em celulares simples, por teclado e com bom contraste.
- **Linguagem simples:** textos claros, sem jargão.

Os princípios estão detalhados no [roadmap](./ROADMAP.md#-princípios-que-valem-em-todas-as-fases).

## 🛠️ Stack

| Camada              | Tecnologia                                                                        | Por quê                                                                    |
| ------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| **Frontend**        | [Next.js 16](https://nextjs.org/) (App Router) + TypeScript                       | Renderização no servidor, bom desempenho em celulares e ecossistema maduro |
| **Backend e banco** | [Supabase](https://supabase.com/) (PostgreSQL, Auth, Storage, Row Level Security) | Banco, autenticação, arquivos e permissões num só lugar                    |
| **Hospedagem**      | [Vercel](https://vercel.com/) + Supabase                                          | Publicação simples e plano gratuito suficiente para o início               |
| **Estilos**         | CSS puro                                                                          | Pacote pequeno e controle total                                            |
| **Banco local**     | [Supabase CLI](https://supabase.com/docs/guides/local-development) + Docker       | Mesmo banco do produção, rodando na própria máquina                        |

A decisão e as alternativas descartadas estão no [ADR 0001](./docs/adr/0001-stack.md).

## 🚀 Como rodar localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) 22 ou superior (verificado com a versão 26)
- [npm](https://www.npmjs.com/)
- [Git](https://git-scm.com/)
- [Docker](https://www.docker.com/), apenas se for rodar o Supabase local

### 1. Clone o repositório

```bash
git clone https://github.com/kruschewskyjoao95/rede-artesa.git
cd rede-artesa
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

```bash
cp .env.example .env.local
```

Preencha `.env.local` com a URL e a chave **anon public** do seu projeto no Supabase (em Project Settings → API). A chave `service_role` ignora as regras de segurança do banco, nunca deve ir para uma variável `NEXT_PUBLIC_` e a aplicação recusa funcionar com ela. Sem elas, o formulário da lista de espera avisa que está em ambiente de teste e mostra o e-mail no terminal do `npm run dev` — nada é gravado no banco. Isso serve apenas para testar a página.

> Nunca commite o arquivo `.env.local`. Ele já está no `.gitignore`.

`NEXT_PUBLIC_SITE_URL` é a URL pública do site (ex.: `https://rede-artesa.vercel.app`). Ela alimenta o Open Graph e o Twitter card: sem ela, o link compartilhado no WhatsApp, Instagram ou LinkedIn sai sem imagem. Defina-a ao publicar.

### 4. Execute o projeto

```bash
npm run dev
```

Acesse <http://localhost:3000> no navegador. A página de privacidade fica em <http://localhost:3000/privacidade> e as categorias da lista, em <http://localhost:3000/materiais>.

### Banco de dados (opcional na Fase 1)

Com Docker, suba o Supabase local e aplique as migrações:

```bash
npx supabase start
npx supabase db reset
```

Sem Docker, crie um projeto no Supabase, abra o SQL Editor e execute o conteúdo de `supabase/migrations/20261211000000_waitlist.sql`.

## 📁 Estrutura do projeto

```text
rede-artesa/
├── app/                          # Rotas e páginas (Next.js App Router)
│   ├── api/waitlist/route.ts     # API da lista de espera
│   ├── [categoria]/page.tsx      # Lista de perguntas por categoria
│   ├── perguntas/[slug]/page.tsx # Página de uma pergunta
│   ├── privacidade/page.tsx      # Aviso de privacidade da lista
│   ├── fontes/                   # Fontes servidas pelo próprio projeto
│   ├── fontes/og/                # Versões estáticas das fontes (imagem de compartilhamento)
│   ├── globals.css               # Sistema visual
│   ├── icon.svg                  # Ícone do site
│   ├── layout.tsx                # Cabeçalho, rodapé e metadados
│   ├── opengraph-image.tsx       # Imagem do link compartilhado
│   └── page.tsx                  # Lista de perguntas e lista de espera
├── components/
│   ├── AcoesPergunta.tsx         # Curtir, seguir e denunciar (avisos honestos)
│   ├── CampoResposta.tsx         # Campo de resposta da pergunta
│   ├── CategoriasNav.tsx         # Categorias da banda, com a ativa marcada
│   ├── ListaPerguntas.tsx        # A lista em livro-caixa
│   └── WaitlistForm.tsx          # Formulário da lista de espera
├── docs/
│   ├── adr/0001-stack.md         # Decisão da stack
│   ├── adr/0002-modelo-dados.md  # Modelo de dados do MVP (comunidade)
│   ├── pesquisa/                 # Roteiro e modelos das entrevistas
│   └── pendencias.md             # Decisões em aberto
├── lib/
│   ├── perguntas.ts              # Perguntas de exemplo do fórum
│   ├── site.ts                   # Nome, contato e links do projeto
│   └── waitlist.ts               # Validação do formulário
├── supabase/
│   ├── config.jsonc              # Configuração do Supabase local
│   ├── README.md                 # Guia da pasta (gerado pela CLI)
│   └── migrations/               # Estrutura do banco, versionada
├── scripts/
│   └── gerar-fontes-og.py        # Gera as fontes da imagem de compartilhamento
├── tests/                        # Testes automatizados
├── .github/
│   ├── workflows/ci.yml          # Verificação automática de cada pull request
│   └── ISSUE_TEMPLATE/           # Modelos de issue e pull request
├── .env.example                  # Exemplo de variáveis de ambiente
├── AGENTS.md                     # Guia para ferramentas de IA
├── DESIGN.md                     # Sistema de design: tokens, componentes e regras
├── PRODUCT.md                    # Verdade do produto: público, promessa e restrições
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
├── ROADMAP.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

## 🧪 Testes e qualidade

A verificação roda na sua máquina, com um comando:

```bash
npm run verify
```

Ele roda, nesta ordem, e para no primeiro erro:

| Passo      | Comando                | O que confere                                  |
| ---------- | ---------------------- | ---------------------------------------------- |
| Formatação | `npm run format:check` | Se os arquivos estão no formato do Prettier    |
| Estilo     | `npm run lint`         | Estilo e erros comuns de JavaScript/TypeScript |
| Tipos      | `npm run typecheck`    | Tipos do TypeScript                            |
| Testes     | `npm test`             | Testes automatizados (ver abaixo)              |
| Compilação | `npm run build`        | Compilação de todas as rotas                   |

Rode `npm run verify` antes de abrir um pull request. `npm run format` reescreve os arquivos no formato do Prettier, e cada passo também pode ser rodado sozinho.

Não há verificação automática no GitHub: nada roda nos servidores do GitHub, e nenhum segredo do projeto é usado por lá. A checagem é local, e quem envia um pull request é responsável por rodá-la.

Os testes hoje cobrem a validação pura da lista de espera, em `tests/`. Os testes que importam mais — autenticação e permissões (políticas de RLS), que são o que protege os dados das usuárias — entram na Fase 2. O esquema que essas políticas vão proteger está no [ADR 0002](./docs/adr/0002-modelo-dados.md).

## 🤝 Como contribuir

Contribuições são muito bem-vindas: código, documentação, pesquisa, design ou revisão de textos. Leia o [guia de contribuição](./CONTRIBUTING.md) e o [código de conduta](./CODE_OF_CONDUCT.md) antes de começar.

## ⚖️ Privacidade e LGPD

O projeto segue a Lei Geral de Proteção de Dados desde a primeira coleta:

- **Coleta mínima.** A lista de espera pede apenas e-mail; nome e estado são opcionais. Não há rastreadores de publicidade nem cookies de terceiros.
- **Finalidade explícita.** O aviso de privacidade da lista de espera, na rota `/privacidade` do site, diz o que coletamos, para quê, por quanto tempo e com quem compartilhamos.
- **Consentimento revogável.** A pessoa entra na lista por escolha própria e pode sair quando quiser.
- **Sem dados pessoais no repositório.** As notas das entrevistas são guardadas sem identificação.

A Política de Privacidade e os Termos de Uso da plataforma, o consentimento separado para e-mails não essenciais e o fluxo de exclusão de conta são entregáveis da Fase 2 (marco 2.0). A revisão jurídica está prevista na Fase 4.

## 📄 Licença

Este projeto é distribuído sob a licença MIT. Consulte o arquivo [LICENSE](./LICENSE).

## 🙏 Agradecimentos

- A todas as artesãs que inspiram este projeto e que, com seu fazer manual, tecem comunidade e cultura.
- Aos projetos open source Sawaka, Confraria da Arte e Kalpana AI, que abriram caminho com ideias valiosas sobre como servir o ecossistema artesão.

> "A melhor forma de prever o futuro é construí-lo juntas."

Se você é artesã, desenvolvedora, designer ou simplesmente acredita nesta ideia, junte-se a nós. 💚
