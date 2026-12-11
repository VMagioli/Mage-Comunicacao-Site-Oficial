-- ============================================================================
-- MAGE Comunicação — Segurança em Profundidade (Padrão Fabrício Magioli)
-- Execute este script no SQL Editor do seu projeto Supabase.
-- ============================================================================

-- 1. Tabela de administradores autorizados (gerenciada somente via SQL Editor)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

drop policy if exists "Admin pode verificar proprio registro" on public.admin_users;
create policy "Admin pode verificar proprio registro"
  on public.admin_users for select
  to authenticated
  using (auth.uid() = user_id);

-- Popula automaticamente com os e-mails administrativos ja cadastrados no Auth
insert into public.admin_users (user_id, email)
select id, lower(email)
from auth.users
where lower(email) in (
  'vitor@magecomunicacao.com.br',
  'lana@magecomunicacao.com.br',
  'magioli@magecomunicacao.com.br'
)
on conflict (user_id) do update
set email = excluded.email;

-- 2. Funcao segura de verificacao de admin
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

-- 3. Politicas RLS de escrita para posts e cases (somente admin_users via API)
drop policy if exists "Somente admin gerencia posts" on public.posts;
create policy "Somente admin gerencia posts"
  on public.posts for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Somente admin gerencia cases" on public.cases;
create policy "Somente admin gerencia cases"
  on public.cases for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 4. Restricao de escrita/exclusao no bucket blog-covers para admin_users
drop policy if exists "Somente admin envia imagens blog-covers" on storage.objects;
create policy "Somente admin envia imagens blog-covers"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'blog-covers' and public.is_admin());

drop policy if exists "Somente admin atualiza imagens blog-covers" on storage.objects;
create policy "Somente admin atualiza imagens blog-covers"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'blog-covers' and public.is_admin())
  with check (bucket_id = 'blog-covers' and public.is_admin());

drop policy if exists "Somente admin exclui imagens blog-covers" on storage.objects;
create policy "Somente admin exclui imagens blog-covers"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'blog-covers' and public.is_admin());

-- 5. CHECK constraints de integridade (NOT VALID para nao quebrar registros antigos)
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'posts_slug_format_chk'
  ) then
    alter table public.posts
      add constraint posts_slug_format_chk
      check (slug ~ '^[a-z0-9-]+$' and char_length(slug) between 2 and 180) not valid;
  end if;

  if not exists (
    select 1 from pg_constraint where conname = 'posts_lengths_chk'
  ) then
    alter table public.posts
      add constraint posts_lengths_chk
      check (
        char_length(trim(title)) between 3 and 220
        and char_length(trim(excerpt)) between 10 and 600
      ) not valid;
  end if;

  if not exists (
    select 1 from pg_constraint where conname = 'cases_slug_format_chk'
  ) then
    alter table public.cases
      add constraint cases_slug_format_chk
      check (slug ~ '^[a-z0-9-]+$' and char_length(slug) between 2 and 180) not valid;
  end if;

  if not exists (
    select 1 from pg_constraint where conname = 'cases_lengths_chk'
  ) then
    alter table public.cases
      add constraint cases_lengths_chk
      check (
        char_length(trim(client_name)) between 2 and 200
        and char_length(trim(summary)) between 10 and 1000
      ) not valid;
  end if;
end $$;
