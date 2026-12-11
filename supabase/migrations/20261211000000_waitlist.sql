-- Lista de espera da Fase 1 (marco 1.4 do roadmap).
-- Aplicar com `npx supabase db reset` (local) ou pelo SQL Editor do painel do Supabase.

create schema if not exists extensions;
create extension if not exists citext with schema extensions;

create table public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email extensions.citext not null unique,
  nome text check (nome is null or char_length(nome) <= 80),
  uf text check (uf is null or uf ~ '^[A-Z]{2}$'),
  consentimento boolean not null check (consentimento),
  consentido_em timestamptz not null default now(),
  criado_em timestamptz not null default now()
);

comment on table public.waitlist is
  'Pessoas que pediram aviso quando a plataforma abrir. Leitura apenas pelo painel (service role).';

alter table public.waitlist enable row level security;

-- Visitantes só podem incluir o próprio registro, e apenas com consentimento.
grant usage on schema public to anon, authenticated;
grant insert on public.waitlist to anon, authenticated;
revoke select, update, delete on public.waitlist from anon, authenticated;

create policy "visitantes entram na lista de espera"
  on public.waitlist
  for insert
  to anon, authenticated
  with check (consentimento);
