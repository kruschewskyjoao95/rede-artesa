# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Artesãs brasileiras que trabalham sozinhas, em casa, e produzem de tudo: crochê, cerâmica, bordado, costura, madeira, bijuteria — iniciantes e veteranas, com familiaridade baixa ou média com a internet.

A situação típica: uma dúvida sobre material, técnica ou preço que hoje ela leva para o WhatsApp, o Instagram ou um grupo de bairro, sem resposta garantida. A maior parte usa celular e internet lenta, e trabalha em horários irregulares — quando tem tempo, é no meio de outra tarefa.

Outras audiências, quando existirem: a pessoa que mantém o projeto (modera, responde denúncia, revisa conteúdo) e a artesã que quer seguir outras artesãs e ver o trabalho delas.

## Product Purpose

Uma rede social de nicho, com a lógica de fórum comunitário, onde artesãs tiram dúvidas sobre técnicas, materiais e precificação, compartilham seu trabalho, curtem o que é bom e seguem umas às outras — num ambiente seguro, moderado e sem barulho.

O projeto está na Fase 1 (pesquisa e validação). Hoje existe a página de validação com a lista de perguntas e a lista de espera; o fórum com banco e login é o MVP da Fase 2. Sucesso na Fase 1 significa 15–20 entrevistas realizadas e 100 e-mails na lista de espera em duas semanas, com 40% confirmando interesse.

## Positioning

Um fórum calmo e moderado, feito para artesãs, onde a ajuda vem de pessoas no mesmo ofício e não de engajamento. Três coisas que uma rede social generalista não oferece e que o produto assume de forma explícita:

- **Segurança antes de função social.** Denúncia, bloqueio e moderação existem antes de qualquer funcionalidade que crie vínculo entre usuárias.
- **Privacidade desde a primeira coleta.** Coleta mínima, finalidade explícita, exclusão de conta antes do lançamento público. Sem rastreadores de publicidade e sem cookies de terceiros.
- **Linguagem e acesso.** Português do Brasil simples, sem jargão, em páginas leves que abrem em celular simples e conexão lenta, operáveis por teclado e com contraste WCAG 2.2 AA.

Não é gamificação, não é feed de atenção, não é vitrine de loja: é rede de apoio entre artesãs.

## Operating Context

- A artesã trabalha sozinha, muitas vezes em casa, com o trabalho interrompido por encomendas e prazos.
- O dispositivo de uso é o celular, em rede móvel, muitas vezes com plano de dados limitado. O computador é exceção, não regra.
- Quando busca ajuda, prefere áudio ou mensagem de voz a formulário; a resposta boa é de outra artesã, em linguagem de ofício.
- Receio real e declarado: exposição do trabalho, exposição de dados pessoais e perda de tempo.
- A manutenção do projeto é feita por poucas pessoas, open source, com custo próximo de zero e sem plantão.

## Capabilities and Constraints

Confirmados para as fases seguintes:

- **Fase 2 (MVP):** fórum com perguntas, respostas e categorias temáticas; perfil com foto, bio, especialidades e links; curtir em perguntas e respostas; seguir artesãs e listar o conteúdo de quem se segue; busca por palavras-chave; denúncia de conteúdo e de perfil, fila de moderação manual e bloqueio entre artesãs; política de privacidade, termos de uso e exclusão de conta.
- **Fase 3:** mensagens diretas (com bloqueio e denúncia dentro da conversa), notificações no site e por e-mail, feed de atividades, selos de participação.
- **Fase 4:** governança de dados e revisão jurídica, moderação comunitária, modelo de sustentabilidade, PWA.

Restrições técnicas e de produto:

- Next.js 16 (App Router), TypeScript estrito, **CSS puro** sem biblioteca de estilo, Supabase (PostgreSQL, Auth, Storage, RLS), hospedagem Vercel + Supabase. Hospedagem em VPS própria fica como último recurso.
- Páginas leves: funciona em celular simples e conexão lenta.
- Duas larguras pensadas juntas desde o início (celular e desktop), com paridade de função e hierarquia — não um layout adaptado do outro.
- **Tema claro apenas** nesta fase; os tokens são estruturados para permitir tema escuro depois, sem refazer o sistema.
- Sem dados pessoais no repositório. Chave `service_role` nunca em variável pública.

Fatos explicitamente em aberto (ver `docs/pendencias.md`): nome definitivo do projeto, titularidade da licença, prazo de retenção dos e-mails, faixa etária permitida, região do Supabase, semântica da curtida, se seguir é direto ou passa por aprovação, se o fórum aceita fotos, e quem assume a fila de moderação no MVP.

## Brand Commitments

- **Nome:** "Rede Artesã" é nome de trabalho, ainda provisório.
- **Voz:** português do Brasil, calmo, frases curtas, sem jargão técnico, tratando a pessoa pelo nome e sem pressa. Erros explicam o problema e a saída.
- **Licença:** MIT, open source, banco versionado junto com o código.
- **Sem gamificação:** nada de pontos, medalhas competitivas ou contador de "streak" como mecanismo de retenção.
- **Sem rastreamento de terceiros.**

## Evidence on Hand

- Roteiro, modelo de notas e síntese da pesquisa em `docs/pesquisa/`. **A síntese está vazia: nenhuma entrevista foi realizada.**
- Página de validação com a lista de perguntas e a lista de espera — hipóteses declaradas como hipóteses, ainda não validadas.
- Aviso de privacidade da lista de espera (`app/privacidade`) e Código de Conduta.
- Sem material fotográfico real, sem logo (só um `icon.svg` de marca provisória), sem print de produto, sem depoimento, sem dado de uso.

Qualquer ilustração, dado ou nome próprio criado no design é sintético e marcado como tal.

## Product Principles

1. **Nada que crie vínculo entra sem como cortar.** Bloqueio, denúncia e moderação vêm antes de curtir, seguir e mensagem.
2. **Coleta mínima, finalidade dita, exclusão possível.** Inclusive antes do lançamento.
3. **Acessibilidade como requisito, não como revisão final.** WCAG 2.2 AA, teclado, foco visível, contraste verificado, leve em celular simples e rede lenta.
4. **Linguagem simples.** Nenhuma interface fala com jargão técnico de software.
5. **Tudo versionado no repositório** — banco, políticas de acesso e decisões técnicas.

## Accessibility & Inclusion

Público com baixa familiaridade digital. Requisitos confirmados: WCAG 2.2 nível AA; todo campo com rótulo; navegação completa por teclado com foco visível; contraste verificado (corpo de texto ≥ 4.5:1, texto grande ≥ 3:1, componentes de interface ≥ 3:1); alvos de toque de 44 px; sem informação transmitida só por cor; sem dependência de hover. Tema claro nesta fase; alto contraste permanece como decisão futura, não como item desta parte.
