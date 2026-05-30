-- Aura Studio — initial schema
-- Run with: supabase db push   (or paste into the Supabase SQL editor)

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- users (extends auth.users with product profile)
-- ---------------------------------------------------------------------------
create table if not exists public.users (
  id            uuid primary key references auth.users (id) on delete cascade,
  email         text unique not null,
  plan          text not null default 'free'
                  check (plan in ('free', 'creator', 'studio')),
  usage_credits integer not null default 50 check (usage_credits >= 0),
  created_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- projects
-- ---------------------------------------------------------------------------
create table if not exists public.projects (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.users (id) on delete cascade,
  name       text not null default 'Untitled Reel',
  preset_id  text,
  platform   text not null default 'instagram'
               check (platform in ('instagram', 'tiktok', 'youtube-shorts')),
  data       jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_user_id_idx on public.projects (user_id);

-- ---------------------------------------------------------------------------
-- media_assets
-- ---------------------------------------------------------------------------
create table if not exists public.media_assets (
  id            uuid primary key default gen_random_uuid(),
  project_id    uuid not null references public.projects (id) on delete cascade,
  type          text not null check (type in ('video', 'image', 'audio')),
  url           text not null,
  duration      integer,                 -- milliseconds
  thumbnail_url text,
  created_at    timestamptz not null default now()
);

create index if not exists media_assets_project_id_idx
  on public.media_assets (project_id);

-- ---------------------------------------------------------------------------
-- audio_tracks
-- ---------------------------------------------------------------------------
create table if not exists public.audio_tracks (
  id            uuid primary key default gen_random_uuid(),
  project_id    uuid not null references public.projects (id) on delete cascade,
  type          text not null
                  check (type in ('music', 'sfx', 'voiceover', 'ambience')),
  url           text not null,
  waveform_data jsonb,
  created_at    timestamptz not null default now()
);

create index if not exists audio_tracks_project_id_idx
  on public.audio_tracks (project_id);

-- ---------------------------------------------------------------------------
-- exports
-- ---------------------------------------------------------------------------
create table if not exists public.exports (
  id         uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  status     text not null default 'queued'
               check (status in ('queued', 'rendering', 'complete', 'failed')),
  output_url text,
  created_at timestamptz not null default now()
);

create index if not exists exports_project_id_idx on public.exports (project_id);

-- ---------------------------------------------------------------------------
-- updated_at trigger for projects
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security — owners only
-- ---------------------------------------------------------------------------
alter table public.users        enable row level security;
alter table public.projects     enable row level security;
alter table public.media_assets enable row level security;
alter table public.audio_tracks enable row level security;
alter table public.exports      enable row level security;

create policy "users self access"
  on public.users for all
  using (auth.uid() = id) with check (auth.uid() = id);

create policy "projects owner access"
  on public.projects for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "media owner access"
  on public.media_assets for all
  using (exists (
    select 1 from public.projects p
    where p.id = media_assets.project_id and p.user_id = auth.uid()
  ))
  with check (exists (
    select 1 from public.projects p
    where p.id = media_assets.project_id and p.user_id = auth.uid()
  ));

create policy "audio owner access"
  on public.audio_tracks for all
  using (exists (
    select 1 from public.projects p
    where p.id = audio_tracks.project_id and p.user_id = auth.uid()
  ))
  with check (exists (
    select 1 from public.projects p
    where p.id = audio_tracks.project_id and p.user_id = auth.uid()
  ));

create policy "exports owner access"
  on public.exports for all
  using (exists (
    select 1 from public.projects p
    where p.id = exports.project_id and p.user_id = auth.uid()
  ))
  with check (exists (
    select 1 from public.projects p
    where p.id = exports.project_id and p.user_id = auth.uid()
  ));
