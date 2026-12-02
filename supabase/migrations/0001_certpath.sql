-- CertPath schema. Run once in the Supabase SQL editor (Dashboard > SQL > New query).
-- All objects are prefixed cp_ so they cannot collide with other apps in the same project.

create extension if not exists pgcrypto;

-- ───────────── Core tenancy ─────────────
create table if not exists public.cp_organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  plan_status text not null default 'trial' check (plan_status in ('trial','active','past_due','canceled')),
  created_at timestamptz not null default now()
);
create table if not exists public.cp_members (
  org_id uuid not null references public.cp_organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner','admin','member')),
  primary key (org_id, user_id)
);
create table if not exists public.cp_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, company text, job_title text,
  org_id uuid references public.cp_organizations(id) on delete set null,
  created_at timestamptz not null default now()
);

-- ───────────── Product data ─────────────
create table if not exists public.cp_org_frameworks (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.cp_organizations(id) on delete cascade,
  framework text not null, created_at timestamptz not null default now(),
  unique (org_id, framework)
);
create table if not exists public.cp_controls (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.cp_organizations(id) on delete cascade,
  framework text not null, code text not null, title text not null, description text,
  status text not null default 'needs_work' check (status in ('needs_work','in_progress','passing','not_applicable')),
  owner_email text, due_date date,
  created_at timestamptz not null default now()
);
create table if not exists public.cp_evidence (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.cp_organizations(id) on delete cascade,
  control_id uuid references public.cp_controls(id) on delete set null,
  name text not null, storage_path text not null, size_bytes bigint, mime text,
  uploaded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create table if not exists public.cp_policies (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.cp_organizations(id) on delete cascade,
  title text not null, body text not null default '',
  status text not null default 'draft' check (status in ('draft','published','archived')),
  ai_generated boolean not null default false,
  updated_at timestamptz not null default now(), created_at timestamptz not null default now()
);
create table if not exists public.cp_risks (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.cp_organizations(id) on delete cascade,
  title text not null, description text,
  likelihood int not null check (likelihood between 1 and 5),
  impact int not null check (impact between 1 and 5),
  score int generated always as (likelihood * impact) stored,
  status text not null default 'open' check (status in ('open','mitigating','accepted','closed')),
  mitigation text, created_at timestamptz not null default now()
);
create table if not exists public.cp_vendors (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.cp_organizations(id) on delete cascade,
  name text not null, category text, website text,
  risk_tier text not null default 'medium' check (risk_tier in ('low','medium','high','critical')),
  status text not null default 'to_review' check (status in ('to_review','in_review','approved','rejected')),
  notes text, ai_summary text, created_at timestamptz not null default now()
);
create table if not exists public.cp_questionnaires (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.cp_organizations(id) on delete cascade,
  name text not null, requester text,
  status text not null default 'open' check (status in ('open','in_review','completed')),
  created_at timestamptz not null default now()
);
create table if not exists public.cp_questions (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.cp_organizations(id) on delete cascade,
  questionnaire_id uuid not null references public.cp_questionnaires(id) on delete cascade,
  question text not null, answer text,
  status text not null default 'unanswered' check (status in ('unanswered','ai_drafted','approved')),
  position int not null default 0, created_at timestamptz not null default now()
);
create table if not exists public.cp_integrations (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.cp_organizations(id) on delete cascade,
  provider text not null, status text not null default 'connected' check (status in ('connected','disconnected')),
  note text, created_at timestamptz not null default now(), unique (org_id, provider)
);
create table if not exists public.cp_trust_pages (
  org_id uuid primary key references public.cp_organizations(id) on delete cascade,
  slug text unique not null, headline text, summary text, published boolean not null default false,
  show_controls boolean not null default true, updated_at timestamptz not null default now()
);
create table if not exists public.cp_notifications (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.cp_organizations(id) on delete cascade,
  title text not null, body text, read boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.cp_usage (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.cp_organizations(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  kind text not null, units int not null default 1,
  created_at timestamptz not null default now()
);
create index if not exists cp_usage_org_idx on public.cp_usage(org_id, created_at);
create table if not exists public.cp_subscriptions (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.cp_organizations(id) on delete cascade,
  plan text not null check (plan in ('starter','growth','scale')),
  status text not null default 'reported' check (status in ('reported','active','rejected','canceled')),
  source text not null default 'selar', reference text,
  created_at timestamptz not null default now(), confirmed_at timestamptz
);
create table if not exists public.cp_demo_requests (
  id uuid primary key default gen_random_uuid(),
  email text not null, name text, company text, team_size text, message text,
  created_at timestamptz not null default now()
);

-- ───────────── Helpers ─────────────
create or replace function public.cp_is_member(o uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.cp_members m where m.org_id = o and m.user_id = auth.uid());
$$;

-- ───────────── Row Level Security ─────────────
do $$
declare t text;
begin
  foreach t in array array['cp_org_frameworks','cp_controls','cp_evidence','cp_policies','cp_risks','cp_vendors',
                           'cp_questionnaires','cp_questions','cp_integrations','cp_trust_pages','cp_notifications','cp_usage'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists %I on public.%I', t||'_all', t);
    execute format('create policy %I on public.%I for all to authenticated using (public.cp_is_member(org_id)) with check (public.cp_is_member(org_id))', t||'_all', t);
  end loop;
end $$;

alter table public.cp_organizations enable row level security;
drop policy if exists cp_org_select on public.cp_organizations;
create policy cp_org_select on public.cp_organizations for select to authenticated using (public.cp_is_member(id));
drop policy if exists cp_org_update on public.cp_organizations;
create policy cp_org_update on public.cp_organizations for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
-- NOTE: plan / plan_status are changed only by the service role (billing webhook), see trigger below.
create or replace function public.cp_protect_plan() returns trigger language plpgsql as $$
begin
  if auth.role() <> 'service_role' and (new.plan is distinct from old.plan or new.plan_status is distinct from old.plan_status) then
    raise exception 'plan changes are server-side only';
  end if;
  return new;
end $$;
drop trigger if exists cp_protect_plan on public.cp_organizations;
create trigger cp_protect_plan before update on public.cp_organizations for each row execute function public.cp_protect_plan();

alter table public.cp_members enable row level security;
drop policy if exists cp_members_select on public.cp_members;
create policy cp_members_select on public.cp_members for select to authenticated using (user_id = auth.uid() or public.cp_is_member(org_id));

alter table public.cp_profiles enable row level security;
drop policy if exists cp_profiles_self on public.cp_profiles;
create policy cp_profiles_self on public.cp_profiles for all to authenticated using (id = auth.uid()) with check (id = auth.uid());

alter table public.cp_subscriptions enable row level security;
drop policy if exists cp_subs_select on public.cp_subscriptions;
create policy cp_subs_select on public.cp_subscriptions for select to authenticated using (public.cp_is_member(org_id));
drop policy if exists cp_subs_report on public.cp_subscriptions;
create policy cp_subs_report on public.cp_subscriptions for insert to authenticated
  with check (public.cp_is_member(org_id) and status = 'reported');

alter table public.cp_demo_requests enable row level security;
drop policy if exists cp_demo_insert on public.cp_demo_requests;
create policy cp_demo_insert on public.cp_demo_requests for insert to anon, authenticated with check (true);

-- Public trust pages are readable by anyone when published.
drop policy if exists cp_trust_public on public.cp_trust_pages;
create policy cp_trust_public on public.cp_trust_pages for select to anon using (published = true);

-- ───────────── Table privileges ─────────────
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on
  public.cp_organizations, public.cp_members, public.cp_profiles, public.cp_org_frameworks, public.cp_controls,
  public.cp_evidence, public.cp_policies, public.cp_risks, public.cp_vendors, public.cp_questionnaires,
  public.cp_questions, public.cp_integrations, public.cp_trust_pages, public.cp_notifications, public.cp_usage,
  public.cp_subscriptions to authenticated;
grant insert on public.cp_demo_requests to anon, authenticated;
grant select on public.cp_trust_pages to anon;

-- ───────────── New-user bootstrap ─────────────
create or replace function public.cp_handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare o uuid; nm text; co text;
begin
  nm := coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1));
  co := coalesce(nullif(new.raw_user_meta_data->>'company',''), nm || '''s workspace');
  insert into public.cp_organizations(name, owner_id) values (co, new.id) returning id into o;
  insert into public.cp_members(org_id, user_id, role) values (o, new.id, 'owner');
  insert into public.cp_profiles(id, full_name, company, org_id) values (new.id, nm, co, o);
  insert into public.cp_org_frameworks(org_id, framework) values (o, 'soc-2');
  insert into public.cp_controls(org_id, framework, code, title, description) values
    (o,'soc-2','CC1.1','Code of conduct acknowledged','All personnel acknowledge the code of conduct on hire and annually.'),
    (o,'soc-2','CC2.1','Security policies published','Information security policies are approved and published to personnel.'),
    (o,'soc-2','CC3.2','Annual risk assessment completed','A formal risk assessment is performed and reviewed at least annually.'),
    (o,'soc-2','CC6.1','MFA enforced for production access','Multi-factor authentication is required for all production systems.'),
    (o,'soc-2','CC6.2','Access reviews performed quarterly','User access to critical systems is reviewed every quarter.'),
    (o,'soc-2','CC6.6','Encryption in transit and at rest','Customer data is encrypted with industry-standard algorithms.'),
    (o,'soc-2','CC7.1','Vulnerability scanning in place','Infrastructure and dependencies are scanned for known vulnerabilities.'),
    (o,'soc-2','CC7.3','Incident response plan tested','The incident response plan is documented and exercised annually.'),
    (o,'soc-2','CC8.1','Change management enforced','Code changes require review and approval before deployment.'),
    (o,'soc-2','CC9.2','Vendor risk assessments done','Critical vendors are assessed before onboarding and annually.');
  insert into public.cp_notifications(org_id, title, body) values
    (o, 'Welcome to CertPath', 'Your SOC 2 workspace is ready with 10 starter controls. Connect an integration to begin automated testing.');
  return new;
end $$;
drop trigger if exists cp_on_auth_user_created on auth.users;
create trigger cp_on_auth_user_created after insert on auth.users for each row execute function public.cp_handle_new_user();

-- ───────────── Storage (evidence files) ─────────────
insert into storage.buckets (id, name, public) values ('cp-evidence', 'cp-evidence', false) on conflict (id) do nothing;
drop policy if exists cp_evidence_rw on storage.objects;
create policy cp_evidence_rw on storage.objects for all to authenticated
  using (bucket_id = 'cp-evidence' and public.cp_is_member(((storage.foldername(name))[1])::uuid))
  with check (bucket_id = 'cp-evidence' and public.cp_is_member(((storage.foldername(name))[1])::uuid));
