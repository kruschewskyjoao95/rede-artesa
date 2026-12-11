# 🤝 Como contribuir

Obrigada pelo interesse. Este projeto é feito por e para a comunidade, e toda ajuda conta: código, documentação, pesquisa, design ou revisão de textos.

Antes de começar, leia o [Código de Conduta](./CODE_OF_CONDUCT.md). Participar do projeto implica concordar com ele.

## O que está em andamento

O projeto está na Fase 1 do [roadmap](./ROADMAP.md): pesquisa e validação. As prioridades agora são:

1. realizar as entrevistas com artesãs (roteiro em [`docs/pesquisa/`](./docs/pesquisa/));
2. publicar o repositório e divulgar a lista de espera;
3. manter o site funcionando e acessível.

Sugestões fora desse escopo são bem-vindas, mas podem ficar para as fases seguintes. Abra uma issue antes de começar a trabalhar, para alinharmos.

## Configurando o ambiente

Siga o passo a passo do [README](./README.md#-como-rodar-localmente). Em resumo: Node.js 22 ou superior, `npm install`, `cp .env.example .env.local` e `npm run dev`.

## Fluxo de trabalho

1. **Abra uma issue** descrevendo o problema ou a ideia, e espere o retorno antes de investir tempo.
2. **Crie uma branch** a partir de `main`: `git checkout -b tipo/descricao-curta` (ex.: `feat/busca-no-forum`, `docs/roteiro-entrevista`, `fix/formulario-lista`).
3. **Faça mudanças pequenas e focadas.** Uma pull request resolve um assunto.
4. **Verifique antes de enviar:** `npm run lint`, `npm run typecheck`, `npm test` e `npm run build` precisam passar. É o mesmo que o GitHub Actions roda no pull request.
5. **Abra a pull request** descrevendo o que mudou, por quê e como testar.

## Padrões

- **Código:** TypeScript com tipagem estrita. Componentes de servidor por padrão; `"use client"` só quando houver interação. Identificadores em inglês, comentários e textos de interface em português.
- **Estilos:** CSS puro em `app/globals.css`, com nomes de classe em inglês. Sem bibliotecas de estilo.
- **Texto:** português do Brasil, linguagem simples, frases curtas, sem jargão.
- **Acessibilidade:** todo campo tem rótulo, tudo funciona por teclado, o foco é visível, o contraste atende à WCAG 2.2 AA e imagens têm texto alternativo.
- **Commits:** [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/) em português: `feat: adiciona busca no fórum`, `fix: corrige foco do formulário`, `docs: atualiza roteiro de entrevista`.

## Privacidade

- Nunca commite dados pessoais: e-mails, nomes, telefones, fotos ou notas de entrevista que identifiquem alguém. As notas de pesquisa vão para o repositório sem identificação (veja o [modelo de notas](./docs/pesquisa/modelo-notas.md)).
- Segredos e chaves ficam em `.env.local`, nunca no repositório.

## Segurança

Encontrou uma vulnerabilidade? Não abra uma issue pública. Use o canal privado do GitHub: **Security → Report a vulnerability** no repositório.

## Revisão

Toda pull request é revisada por pelo menos uma pessoa. O prazo de resposta depende da disponibilidade de quem mantém o projeto; se demorar, comente na pull request.
