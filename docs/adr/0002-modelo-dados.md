# ADR 0002 — Modelo de dados da comunidade (MVP)

- **Status:** proposta (revisar depois do marco 1.1)
- **Data:** 11 de dezembro de 2026
- **Decide:** marcos 2.2 a 2.4 do roadmap (Fase 2)

## Contexto

O MVP da Fase 2 é uma comunidade, não um conjunto de páginas: fórum com tópicos e comentários, perfis, curtidas e o sistema de seguir. Tudo isso cabe no PostgreSQL do Supabase, com as permissões nas regras de acesso (RLS) e versionadas junto com o código.

Três restrições moldam o esquema:

1. **Privacidade e LGPD.** Cada pessoa controla o que é público (perfil e conteúdo), o que é privado (e-mail, lista de quem sigo, bloqueios) e pode apagar a conta e o que escreveu.
2. **Cortar vínculos.** O bloqueio precisa interromper o follow, esconder o conteúdo uma da outra e impedir comentários novos. Se curtir e seguir forem entregues depois do bloqueio, a comunidade já nasce com ligação que não dá para desfazer.
3. **Custo zero e volume pequeno.** O plano gratuito do Supabase precisa servir o MVP. Isso favorece o modelo relacional simples, com consultas diretas, e afasta infrastructure dedicada.

## Decisão

Todas as tabelas em `public`, com RLS ligado. A identidade da usuária vem de `auth.users` e é replicada em `perfis`.

| Tabela                | Papel                             | Colunas principais                                                                                                                   |
| --------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `perfis`              | Perfil público da artesã          | `id uuid` PK (FK `auth.users.id`), `nome`, `bio`, `especialidades text[]`, `uf`, `avatar_url`, `criado_em`, `atualizado_em`          |
| `categorias`          | Categorias temáticas do fórum     | `id uuid` PK, `slug unique`, `nome`, `ordem`                                                                                         |
| `topicos`             | Tópicos do fórum                  | `id uuid` PK, `autor_id` FK `perfis`, `categoria_id` FK `categorias`, `titulo`, `corpo`, `criado_em`, `atualizado_em`, `removido_em` |
| `comentarios`         | Comentários dos tópicos           | `id uuid` PK, `topico_id` FK `topicos`, `autor_id` FK `perfis`, `corpo`, `criado_em`, `atualizado_em`, `removido_em`                 |
| `curtidas_topico`     | Curtida em tópico                 | `topico_id` FK, `usuario_id` FK, `criado_em`, PK (`topico_id`, `usuario_id`)                                                         |
| `curtidas_comentario` | Curtida em comentário             | `comentario_id` FK, `usuario_id` FK, `criado_em`, PK (`comentario_id`, `usuario_id`)                                                 |
| `seguimentos`         | Quem segue quem                   | `seguinte_id` FK, `seguido_id` FK, `criado_em`, PK (`seguinte_id`, `seguido_id`)                                                     |
| `bloqueios`           | Bloqueio entre artesãs            | `bloqueante_id` FK, `bloqueada_id` FK, `criado_em`, PK (`bloqueante_id`, `bloqueada_id`)                                             |
| `denuncias`           | Denúncias de conteúdo e de perfil | `id uuid` PK, `denunciante_id` FK, `tipo_alvo`, `alvo_id`, `motivo`, `situacao`, `criada_em`, `revisada_em`, `revisada_por`          |

### Regras transversais

1. **Conteúdo é público, escrita é de quem escreveu.** Qualquer pessoa logada lê tópicos e comentários não removidos; `insert` e `update` só do próprio `autor_id`. Ninguém apaga conteúdo de outra pessoa pela aplicação.
2. **Vínculo é privado.** `seguimentos` e `bloqueios` só podem ser lidos pelas duas partes envolvidas. Uma arteã não descobre quem a segue nem quem ela bloqueou.
3. **Bloqueio corta o vínculo.** Com um bloqueio existente: o follow é removido, o conteúdo de uma deixa de aparecer nos.listados da outra e novos comentários são recusados pela API.
4. **Curtida é um par.** Cada pessoa pode curtir uma vez e descurtir; a contagem sai de `count(*)` sobre a tabela, sem coluna contadora.
5. **Denúncia é fila.** O denunciante vê as próprias denúncias; a fila é lida só pelo admin, por papel em `auth.jwt`.
6. **Exclusão de conta apaga o rastro.** O marco 2.0 remove ou anonimiza perfil e conteúdo, e limpa seguimentos, curtidas, bloqueios e denúncias da pessoa.
7. `service_role` nunca vai para o cliente. A API do Next.js fala com o Supabase usando o usuário da sessão.

### Índices

`topicos (categoria_id, criado_em desc)`, `topicos (autor_id, criado_em desc)`, `comentarios (topico_id, criado_em)`, `seguimentos (seguido_id)` e `curtidas_* (usuario_id)`.

## Alternativas consideradas

### Uma tabela de curtidas com alvo polimórfico (`tipo_alvo` + `alvo_id`)

**A favor:** uma tabela a menos e uma só política de RLS.

**Contra:** perde a integridade referencial — o ID apontado pode sumir ou apontar para outro tipo de objeto. Duas tabelas custam quase nada e o Postgres garante a integridade.

### Uma tabela de relacionamentos com tipo (`segue`, `bloqueia`)

**A favor:** um só lugar para o grafo social.

**Contra:** `alvo_id` sem FK por tipo, colunas que se aplicam só a um caso e regras de RLS que precisam de ramificação por tipo. A tabela dupla (`seguimentos`, `bloqueios`) é mais explícita.

### Contadores de curtida em coluna

**A favor:** leitura da lista mais rápida, sem agregação.

**Contra:** dois lugares que podem discordar a cada transação, e mais um dado para acertar na migração. O volume do MVP não pede esse custo.

### Mensagens diretas já na Fase 2

**A favor:** a rede social fica completa mais cedo.

**Contra:** duas funções sociais (fórum e conversa privada) em paralelo no MVP, com o bloqueio ainda em construção. As mensagens entram na Fase 3, com o bloqueio já funcionando e testado.

## Consequências

**Positivas**

- Um esquema enxuto: nove tabelas cobrem o MVP inteiro.
- Toda regra de acesso mora no banco e é versionada nas migrações, o que serve de teste de permissão.
- Curtir e seguir entram sem código extra de infraestrutura: são duas tabelas de junção.

**Negativas e riscos**

- Contagem por consulta custa em tópicos com muitos comentários; se aparecer, o próximo passo é uma view materializada.
- `topicos` e `comentarios` precisam de `removido_em` e não de exclusão física, para que a moderação preserve o histórico da denúncia.
- Texto rico e anexos de imagem ficam para depois: o MVP assume `text` puro, e o Storage do Supabase entra quando o fórum precisar de foto.

## Quando revisar

- Depois das entrevistas do marco 1.1: as dores podem mudar o que precisa existir.
- No fim da Fase 2, com uso real.
- Se a semântica de seguir mudar (pedido de aprovação em vez de seguir direto).
- Se entrar busca textual completa, que exige extensão de busca ou outro índice.
