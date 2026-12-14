-- À exécuter dans Supabase > SQL Editor (peut être relancé sans risque)

-- =========================================================
-- 1. Messages du formulaire de contact
-- =========================================================
create table if not exists public.messages (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  email      text not null check (char_length(email)   between 5 and 254),
  message    text not null check (char_length(message) between 5 and 2000)
);
alter table public.messages add column if not exists ip text;       -- rempli par la base, jamais par le site
create index if not exists messages_ip_time on public.messages (ip, created_at);

alter table public.messages enable row level security;
drop policy if exists "envoi public" on public.messages;
create policy "envoi public" on public.messages for insert to anon with check (true);
revoke all on public.messages from anon;
grant insert (email, message) on public.messages to anon;           -- le public peut seulement écrire ces 2 colonnes, jamais lire

-- Adresse IP de l'appelant (en-têtes de l'API Supabase). Fonction interne : non appelable depuis le site.
create or replace function public.client_ip() returns text language plpgsql stable as $$
declare h json; ip text;
begin
  begin h := nullif(current_setting('request.headers', true), '')::json; exception when others then h := null; end;
  ip := trim(split_part(coalesce(h->>'cf-connecting-ip', h->>'x-forwarded-for', ''), ',', 1));
  return coalesce(nullif(ip, ''), 'unknown');
end $$;
revoke all on function public.client_ip() from public, anon, authenticated;

-- Limitation du débit : refuse les envois en rafale (anti-spam, protège la base)
create or replace function public.messages_guard() returns trigger language plpgsql security definer set search_path = public as $$
declare v_ip text := public.client_ip();
begin
  new.email   := lower(trim(new.email));
  new.message := trim(new.message);
  if new.email !~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$' then raise exception 'bad_email' using errcode = 'P0001'; end if;
  if v_ip <> 'unknown' then
    if (select count(*) from public.messages m where m.ip = v_ip and m.created_at > now() - interval '1 hour') >= 3
    or (select count(*) from public.messages m where m.ip = v_ip and m.created_at > now() - interval '1 day')  >= 8
    then raise exception 'rate_limit' using errcode = 'P0001'; end if;
  end if;
  if (select count(*) from public.messages m where m.email = new.email and m.created_at > now() - interval '1 day') >= 3
  or (select count(*) from public.messages m where m.created_at > now() - interval '1 hour') >= 100
  then raise exception 'rate_limit' using errcode = 'P0001'; end if;
  if exists (select 1 from public.messages m where m.email = new.email and m.message = new.message and m.created_at > now() - interval '1 day')
  then raise exception 'duplicate' using errcode = 'P0001'; end if;
  new.ip := v_ip;
  return new;
end $$;
drop trigger if exists messages_guard on public.messages;
create trigger messages_guard before insert on public.messages for each row execute function public.messages_guard();

-- =========================================================
-- 2. Compteur de visites (1 visite = 1 visiteur différent par jour)
-- =========================================================
create table if not exists public.site_stats (id int primary key default 1 check (id = 1), visits bigint not null default 0);
insert into public.site_stats (id, visits) values (1, 0) on conflict do nothing;
create table if not exists public.visit_log (day date not null, h text not null, primary key (day, h));   -- empreintes d'IP (hachées), purgées au bout de 2 jours
alter table public.site_stats enable row level security;   -- aucune règle : tables inaccessibles directement depuis le site
alter table public.visit_log  enable row level security;

create or replace function public.track_visit() returns bigint language plpgsql security definer set search_path = public as $$
declare n bigint;
begin
  insert into public.visit_log (day, h) values (current_date, md5(public.client_ip() || current_date::text || 'portfolio-artus')) on conflict do nothing;
  if found then update public.site_stats set visits = visits + 1 where id = 1; end if;
  delete from public.visit_log where day < current_date - 2;
  select visits into n from public.site_stats where id = 1;
  return n;
end $$;
create or replace function public.get_visits() returns bigint language sql stable security definer set search_path = public as $$
  select visits from public.site_stats where id = 1 $$;
revoke all on function public.track_visit(), public.get_visits() from public;
grant execute on function public.track_visit(), public.get_visits() to anon;
