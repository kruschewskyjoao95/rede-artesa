# ADR 0001 — Stack: Next.js + Supabase

- **Status:** aceita
- **Data:** 11 de dezembro de 2026
- **Decide:** marco 1.2 da Fase 1

## Contexto

O MVP é um fórum com perfis, busca e moderação, voltado a um público com pouca familiaridade digital e que usa celulares simples. O projeto é open source, mantido por poucas pessoas e precisa começar com custo próximo de zero. A decisão precisa equilibrar velocidade de entrega, facilidade de manutenção e controle sobre os dados das usuárias.

## Decisão

- **Frontend:** Next.js 16 (App Router) com TypeScript e estilos em CSS puro.
- **Backend e banco de dados:** Supabase (PostgreSQL gerenciado, autenticação, armazenamento de imagens e Row Level Security).
- **Hospedagem:** Vercel para o frontend e Supabase para o banco.
- **Desenvolvimento local:** Supabase CLI com Docker, com migrações versionadas em `supabase/migrations`.

## Alternativas consideradas

### WordPress + bbPress

**A favor:** fórum pronto, painel de administração conhecido, plugins de moderação e busca.

**Contra:** a personalização depende de plugins, que aumentam a superfície de segurança e o custo de manutenção; a lógica do fórum fica espalhada entre plugins e banco de dados, o que dificulta a contribuição open source; desempenho e acessibilidade dependem do tema.

### Node.js/Express com frontend React separado

**A favor:** controle total, arquitetura explícita, sem dependência de fornecedor.

**Contra:** mais código para escrever e manter (autenticação, upload, permissões) antes de ter algo para validar; duas implantações em vez de uma.

### Firebase

**A favor:** também é um backend pronto, com bom suporte a tempo real.

**Contra:** banco não relacional, o que complica consultas de fórum (categorias, busca, moderação); regras de segurança menos expressivas que SQL; emulador local mais limitado.

## Consequências

**Positivas**

- Um único projeto no Supabase resolve banco, autenticação, arquivos e permissões.
- As regras de acesso ficam no banco (RLS) e versionadas junto com o código.
- O plano gratuito é suficiente para a Fase 1 e para o MVP, com custo previsível depois.
- O PostgreSQL é um padrão aberto: os dados podem ser exportados e a plataforma pode ser auto-hospedada.

**Negativas e riscos**

- Dependência de dois fornecedores (Vercel e Supabase). Mitigação: ambos têm alternativas compatíveis (Node.js e PostgreSQL).
- RLS exige cuidado: uma política errada expõe dados. Mitigação: testes de permissões a partir da Fase 2 e revisão de toda migração que altere políticas.
- Curva de aprendizado do App Router e do modelo de cache do Next.js 16 para quem contribui.
- O plano gratuito do Supabase pausa projetos inativos; o projeto precisa de uso regular ou de um plano pago.

## Quando revisar

- Se o custo mensal superar o que a comunidade consegue arrecadar (Fase 4).
- Se alguma limitação do Supabase ou da Vercel impedir uma funcionalidade essencial.
- Ao final da Fase 2, com dados reais de uso.
