create table if not exists public.suggestions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.projects(id) on delete cascade,
  source text not null,
  suggestion_type text not null,
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'pending_approval',
  created_at timestamptz not null default now()
);
alter table public.suggestions enable row level security;
create policy "Users can read suggestions for owned projects" on public.suggestions for select using (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
create policy "Users can create suggestions for owned projects" on public.suggestions for insert with check (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
