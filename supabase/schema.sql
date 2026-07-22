-- RollCall — Fase 1: persistência de personagens
-- Rode este script no SQL Editor do seu projeto Supabase (supabase.com/dashboard).

create table if not exists public.characters (
  id uuid primary key default gen_random_uuid(),
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists characters_set_updated_at on public.characters;
create trigger characters_set_updated_at
  before update on public.characters
  for each row execute function public.set_updated_at();

-- Sem conta de usuário na Fase 1 (ver "Questões em aberto" no PRD): qualquer
-- pessoa com o link do personagem pode ler e editar. RLS fica ligado, mas com
-- policies abertas para o papel anon, para já deixar a política explícita no
-- schema em vez de depender de RLS desligado.
alter table public.characters enable row level security;

drop policy if exists "characters_select_anon" on public.characters;
create policy "characters_select_anon"
  on public.characters for select
  to anon
  using (true);

drop policy if exists "characters_insert_anon" on public.characters;
create policy "characters_insert_anon"
  on public.characters for insert
  to anon
  with check (true);

drop policy if exists "characters_update_anon" on public.characters;
create policy "characters_update_anon"
  on public.characters for update
  to anon
  using (true)
  with check (true);
