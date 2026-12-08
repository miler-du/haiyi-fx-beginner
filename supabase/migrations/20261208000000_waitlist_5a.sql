-- 5A 候補名單（已於 2026-12-08 套用到 Supabase 專案 haiyi-fx，這裡留存紀錄）
-- 新表預設不再自動開放給前端，改為逐表明確授權
alter default privileges for role postgres in schema public
  revoke select, insert, update, delete on tables from anon, authenticated;
alter default privileges for role postgres in schema public
  revoke execute on functions from anon, authenticated, public;
alter default privileges for role postgres in schema public
  revoke usage, select on sequences from anon, authenticated;

-- 候補名單：前端只能新增，不能讀取／修改／刪除
create table public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null
    check (char_length(email) between 6 and 254 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  lang text not null default 'zh-TW' check (lang in ('zh-TW','en','ja','ko')),
  source text not null default 'beginner' check (source in ('beginner','academy','fx')),
  consent boolean not null check (consent = true),
  consent_version text not null check (char_length(consent_version) between 1 and 20),
  created_at timestamptz not null default now(),
  withdrawn_at timestamptz
);
comment on table public.waitlist is 'HAIYI FX 候補名單（嘖嘖早鳥通知）。只存 Email、語言、來源與同意紀錄。';
create unique index waitlist_email_lower_key on public.waitlist (lower(email));
alter table public.waitlist enable row level security;
revoke all on table public.waitlist from anon, authenticated;
grant insert (email, lang, source, consent, consent_version) on table public.waitlist to anon, authenticated;
grant select, insert, update, delete on table public.waitlist to service_role;
create policy "anyone can join waitlist with consent"
  on public.waitlist for insert
  to anon, authenticated
  with check (consent = true and withdrawn_at is null);

-- rls_auto_enable 是事件觸發函式（新表自動開 RLS），不該讓前端透過 /rpc 呼叫
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
