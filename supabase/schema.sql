-- =============================================================
-- ZapLink — Schema
-- Run this in the Supabase SQL Editor to set up the database.
-- =============================================================

-- 1. Tabela principal de links encurtados
create table if not exists links (
  id          uuid        primary key default gen_random_uuid(),
  slug        text        unique not null,
  phone       text        not null,           -- número com código do país, ex: 5511999999999
  message     text,                           -- mensagem pré-definida (opcional)
  clicks      integer     not null default 0,
  created_at  timestamptz not null default now()
);

-- 2. Índice para busca rápida por slug
create index if not exists links_slug_idx on links (slug);

-- 3. Row Level Security
alter table links enable row level security;

-- Leitura pública (necessário para o redirecionamento)
create policy "links_read_public"
  on links for select
  using (true);

-- Inserção pública (a validação real ocorre na API Route com a service role key)
create policy "links_insert_public"
  on links for insert
  with check (true);

-- 4. Função para incrementar cliques de forma atômica (evita race conditions)
create or replace function increment_link_clicks(link_slug text)
returns void
language sql
security definer
as $$
  update links set clicks = clicks + 1 where slug = link_slug;
$$;

-- ====================================================================
-- MIGRAÇÃO: Suporte a usuários Pro (rode após o schema inicial)
-- ====================================================================

-- 5. Coluna user_id na tabela links (null = link anônimo / gratuito)
alter table links
  add column if not exists user_id uuid references auth.users(id) on delete set null;

-- 6. Tabela de perfis Pro
create table if not exists profiles (
  id                uuid        primary key references auth.users(id) on delete cascade,
  is_pro            boolean     not null default false,
  pro_since         timestamptz,
  stripe_customer_id text,
  stripe_session_id  text,
  created_at        timestamptz not null default now()
);

alter table profiles enable row level security;

-- Usuários leem e atualizam apenas o próprio perfil
create policy "profiles_select_own"
  on profiles for select
  using (auth.uid() = id);

-- 7. Função para buscar user_id pelo e-mail (usada no webhook)
create or replace function get_user_id_by_email(p_email text)
returns uuid
language sql
security definer
as $$
  select id from auth.users where email = p_email limit 1;
$$;
