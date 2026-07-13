create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  project_id uuid references public.projects(id) on delete cascade,
  task_id uuid references public.tasks(id) on delete cascade,
  action text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.activity_logs enable row level security;
create policy "Users can read own activity logs" on public.activity_logs for select using (auth.uid() = user_id);
create policy "Users can create own activity logs" on public.activity_logs for insert with check (auth.uid() = user_id);
