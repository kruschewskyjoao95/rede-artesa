# 🗺️ Roadmap de Desenvolvimento — Rede Artesã

> **Versão:** 1.2  
> **Última atualização:** 11 de dezembro de 2026  
> **Status:** Fase 1 em andamento

Este documento define as fases, os marcos e os entregáveis do projeto. Ele é a "estrela-guia" do que estamos construindo e de como medimos o progresso. É um documento vivo: é revisado a cada ciclo de feedback da comunidade.

O [README](./README.md) apresenta o projeto e explica como rodar o código. Aqui está o plano. Mudanças de escopo entram por issue com o rótulo `roadmap`.

---

## 📌 Visão geral

O projeto nasce para ser um **espaço seguro, colaborativo e focado nas necessidades reais de artesãs brasileiras**. Muitas enfrentam desafios como baixa inclusão digital, dificuldades de precificação, isolamento profissional e acesso limitado a mercados. A proposta é criar uma comunidade onde a troca de conhecimento, o apoio mútuo e a construção de laços sejam o centro da experiência, começando por um fórum robusto e evoluindo para uma plataforma completa de empoderamento.

**O produto é uma comunidade, não um conjunto de páginas.** O MVP da Fase 2 entrega fórum, perfis, curtidas e o sistema de seguir — a possibilidade de acompanhar outra artesã e de ser ajudada por ela — já com moderação, denúncia e bloqueio. O esquema que sustenta isso está no [ADR 0002](./docs/adr/0002-modelo-dados.md).

A jornada está dividida em **4 fases**, partindo de uma fundação sólida até a sustentabilidade e o crescimento orgânico.

**Sobre os prazos:** as semanas são contadas a partir do início da Fase 1 e assumem ao menos duas pessoas dedicando cerca de 10 horas por semana cada. Com uma pessoa só, some cerca de 50% ao prazo. O prazo é uma estimativa de planejamento, não um compromisso: o que define se uma fase terminou é o critério de sucesso de cada marco.

## 🧭 Princípios que valem em todas as fases

1. **Espaço seguro.** Denúncia, bloqueio e moderação existem antes de qualquer funcionalidade social. Nada que permita contato entre usuárias entra sem um jeito de bloquear e denunciar.
2. **Privacidade desde o início.** Coleta mínima, finalidade explícita e exclusão de conta antes do lançamento público, não depois.
3. **Acessibilidade e inclusão digital.** Páginas leves, que abrem em celulares simples e conexões lentas, navegação por teclado, contraste adequado e textos alternativos. Meta: WCAG 2.2 nível AA.
4. **Linguagem simples.** Textos em português claro, sem jargão técnico, pensados para quem tem pouca familiaridade com a internet.
5. **Código aberto e sustentável.** Tudo versionado no repositório, incluindo banco de dados, políticas de acesso e decisões técnicas.

## 📏 Como medimos

- Cada marco tem um critério de sucesso observável. Um marco só é considerado concluído quando o critério é atingido.
- Métricas de produto (usuárias ativas, retenção, tempo de sessão) são medidas a partir da Fase 2, com linha de base registrada na primeira semana do MVP.
- Dados de uso são coletados de forma agregada, sem identificação individual, e a coleta é descrita na Política de Privacidade.

---

## ✅ Fase 1: Fundação e Validação (Semanas 1–4)

**Objetivo:** Validar o problema com o público-alvo e preparar a base técnica e comunitária para o MVP.

| Marco                              | Entregável                                                                                                                      | Critério de sucesso                                                                                  | Situação                                                  |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| **1.1 Pesquisa com artesãs**       | 15–20 entrevistas com artesãs de diferentes regiões e especialidades; roteiro e modelos em [`docs/pesquisa/`](./docs/pesquisa/) | Identificar as 3 principais dores e as funcionalidades mais valorizadas                              | 🔄 roteiro pronto; entrevistas pendentes                  |
| **1.2 Definição da stack**         | [ADR 0001](./docs/adr/0001-stack.md)                                                                                            | Stack escolhida com base em velocidade de MVP e facilidade de manutenção                             | ✅ concluída                                              |
| **1.3 Repositório e documentação** | Repositório público no GitHub com README, código de conduta e guia de contribuição                                              | Estrutura inicial pronta para receber colaborações                                                   | ✅ concluída                                              |
| **1.4 Landing page de validação**  | Página com formulário de lista de espera e descrição da proposta                                                                | 100 e-mails em 2 semanas, com pelo menos 40% confirmando interesse em uma pergunta de acompanhamento | 🔄 página pronta; coleta depende de configurar o Supabase |

**Depende de:** nada (fase inicial).

**Cuidados da fase:** as notas das entrevistas vão para o repositório sem identificação, e a lista de quem foi entrevistada fica fora dele. A lista de espera já tem aviso de privacidade e consentimento, porque coleta dados pessoais desde o primeiro dia.

---

## 🚧 Fase 2: MVP — Comunidade (Fórum, Perfis, Curtir e Seguir) (Semanas 5–12)

**Objetivo:** Lançar a versão mínima viável com o **coração da plataforma**: o fórum de discussão, os perfis de artesãs e o começo do grafo social — curtir e seguir. O MVP é uma comunidade funcionando ponta a ponta, não um conjunto de páginas isoladas.

| Marco                                 | Entregável                                                                                                                     | Critério de sucesso                                                                                                            |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| **2.0 Privacidade, LGPD e segurança** | Política de Privacidade, Termos de Uso, consentimento separado para e-mails não essenciais e exclusão de conta                 | Nenhuma conta é criada sem aceitar os termos; a exclusão de conta funciona de ponta a ponta em teste                           |
| **2.1 Autenticação e perfis**         | Cadastro e login por e-mail e senha; perfil com foto, bio, especialidades (ex.: crochê, cerâmica) e links                      | Uma artesã consegue se cadastrar e editar seu perfil em menos de 2 minutos, em teste com 5 artesãs                             |
| **2.2 Fórum de discussão**            | Criação de tópicos, comentários e categorias temáticas (ex.: "Dúvidas sobre Materiais", "Precificação", "Mostre seu Trabalho") | 10 tópicos criados por 5–8 usuárias na primeira semana (seed manual)                                                           |
| **2.3 Curtir e seguir**               | Reação de curtida em tópicos e comentários; seguir artesãs e listar o conteúdo de quem se segue                                | Uma artesã consegue seguir outra e ver os tópicos e comentários dela listados para si, em teste com 5 artesãs                  |
| **2.4 Moderação e bloqueio**          | Denúncia de conteúdo e de perfil, fila de moderação manual (admin) e bloqueio entre artesãs                                    | Toda denúncia é revisada em até 24 horas; o bloqueio corta o follow, impede comentários novos e oculta o conteúdo uma da outra |
| **2.5 Busca básica**                  | Campo de busca por palavras-chave em tópicos e comentários                                                                     | A busca retorna resultados relevantes em menos de 1 segundo                                                                    |

**Depende de:** Fase 1 (validação e stack definida).

**Ordem sugerida:** 2.0 e 2.1 antes de qualquer conteúdo; 2.4 (moderação, denúncia e bloqueio) antes de abrir o cadastro ao público; 2.3 só depois que o bloqueio funciona, porque curtir e seguir criam vínculos que precisam poder ser cortados.

**Modelo de dados:** o esquema do MVP — usuárias, tópicos, comentários, curtidas, seguimentos, bloqueios e denúncias — está mapeado no [ADR 0002](./docs/adr/0002-modelo-dados.md), com as regras de acesso previstas.

**Nota sobre escopo:** a Fase 2 cresceu em relação ao plano original (busca, curtir, seguir, bloqueio e denúncia juntos). O prazo foi esticado de 6 para 8 semanas e a Fase 3 começa depois. Se o prazo apertar, o corte é a busca (2.5) — fórum, curtir, seguir, moderação e bloqueio não se cortam.

**Nota sobre "seed content":** para evitar o "deserto" de um fórum vazio, a equipe deve criar de 20 a 30 tópicos iniciais com perguntas reais e convidar 10–15 artesãs "embaixadoras" para participar ativamente nas duas primeiras semanas.

---

## 🌱 Fase 3: Beta — Engajamento e Mensagens (Semanas 13–20)

**Objetivo:** Adicionar funcionalidades que fortalecem os laços comunitários e a retenção, com base no feedback do MVP.

| Marco                                | Entregável                                                                                                          | Critério de sucesso                                                                                           |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **3.1 Mensagens diretas seguras**    | Conversas privadas entre usuárias, com bloqueio, denúncia dentro da conversa e limite para quem ainda não é contato | Pelo menos 15% das usuárias ativas trocam mensagens por semana; toda conversa pode ser bloqueada e denunciada |
| **3.2 Notificações**                 | Notificações no site e por e-mail para respostas, menções e mensagens diretas                                       | Taxa de abertura de e-mails acima de 25%                                                                      |
| **3.3 Feed de atividades**           | Página inicial com tópicos recentes, populares e de quem a pessoa segue                                             | Aumento de 40% no tempo médio de sessão em relação ao MVP                                                     |
| **3.4 Sistema de reputação simples** | Selos por participação (ex.: "Primeira Ajuda", "Artesã Ativa")                                                      | Pelo menos 70% das respondentes de uma pesquisa de satisfação avaliam os selos como positivos                 |

**Depende de:** Fase 2 (MVP estável e com usuárias reais engajadas).

**Nota:** a Fase 3 não cria o grafo social — curtir e seguir já existem desde o marco 2.3. Aqui eles viram feed, notificações e conversas privadas.

---

## 🚀 Fase 4: Produção, Escala e Sustentabilidade (Semanas 21–28+)

**Objetivo:** Consolidar a plataforma como referência para artesãs, garantindo sustentabilidade técnica, legal e financeira.

| Marco                              | Entregável                                                                                          | Critério de sucesso                                                                                                                                |
| ---------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **4.1 Governança de dados**        | Revisão jurídica, encarregado pelo tratamento de dados, relatório de impacto e política de retenção | Documentação aprovada por jurídico e publicada                                                                                                     |
| **4.2 Moderação comunitária**      | Ferramentas para que usuárias de confiança ajudem a moderar, além do admin                          | Redução de 50% no tempo de resposta a denúncias                                                                                                    |
| **4.3 Modelo de sustentabilidade** | Definição de plano (ex.: doações, assinatura simbólica, parcerias)                                  | Primeiras 20 assinaturas ou parcerias firmadas                                                                                                     |
| **4.4 App mobile (PWA)**           | Versão instalável, com experiência otimizada para celular                                           | Páginas principais carregam em até 2,5 s em rede 3G; pelo menos 90% das tarefas principais são concluídas sem erro em teste com artesãs no celular |

**Depende de:** Fase 3 (comunidade ativa e feedback consolidado).

---

## ⚠️ Riscos e o que fazer se atrasar

| Risco                                                   | Sinal de alerta                         | O que fazer                                                 |
| ------------------------------------------------------- | --------------------------------------- | ----------------------------------------------------------- |
| Poucas pessoas contribuidoras                           | Menos de 2 pessoas ativas por 2 semanas | Reduzir o escopo da fase; priorizar fórum e moderação       |
| Fórum vazio                                             | Menos de 10 tópicos na primeira semana  | Reforçar o seed e as embaixadoras antes de abrir o cadastro |
| Sobrecarga de moderação                                 | Denúncias sem resposta em 24 horas      | Limitar o cadastro a convites; pausar novas funcionalidades |
| Custo de hospedagem                                     | Plano gratuito deixando de atender      | Só migrar para planos pagos com receita ou doações          |
| Pesquisa insuficiente                                   | Menos de 10 entrevistas até a semana 4  | Prorrogar a Fase 1; não iniciar a Fase 2 sem as 3 dores     |
| MVP largo demais (Fase 2 com curtir, seguir e bloqueio) | Marco 2.x atrasa mais de 2 semanas      | Cortar a busca (2.5)                                        |

## 📊 Resumo visual das fases

```mermaid
flowchart LR
  F1["Fase 1<br/>Fundação e validação<br/>semanas 1–4"] --> F2["Fase 2<br/>MVP: comunidade<br/>semanas 5–12"] --> F3["Fase 3<br/>Beta: engajamento<br/>semanas 13–20"] --> F4["Fase 4<br/>Produção e escala<br/>semanas 21–28+"]
```

## 📝 Decisões em aberto

As decisões que dependem de quem mantém o projeto estão em [docs/pendencias.md](./docs/pendencias.md).

## 📜 Histórico de versões

- **1.2 (11/12/2026):** produto redefinido como comunidade — curtir, seguir, denúncia e bloqueio entram no MVP da Fase 2; busca passa a 2.5; modelo de dados mapeado no ADR 0002; prazos das fases deslocados.
- **1.1 (11/12/2026):** LGPD antecipada para a Fase 2; mensagens diretas com bloqueio e denúncia; acessibilidade e inclusão digital como princípios; métricas revisadas; stack definida; riscos e decisões em aberto incluídos.
- **1.0:** plano inicial.
