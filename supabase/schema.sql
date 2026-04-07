-- ============================================================
-- Arthur Barré — Portfolio · Supabase schema
-- À exécuter dans Supabase > SQL Editor
-- ============================================================

-- 1. TABLE projects
create table if not exists public.projects (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  title        text not null,
  year         int  not null,
  role         text not null,
  description  text not null,
  description_fr text,
  url          text,
  stack        text[] default '{}',
  cover_image  text,
  position     int default 0,
  published    boolean default true,
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

create index if not exists projects_position_idx on public.projects (position);
create index if not exists projects_published_idx on public.projects (published);

-- updated_at trigger
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists projects_updated_at on public.projects;
create trigger projects_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

-- 2. RLS — Row Level Security
alter table public.projects enable row level security;

-- Lecture publique des projets publiés (anon + authenticated)
drop policy if exists "public read published" on public.projects;
create policy "public read published"
on public.projects for select
using ( published = true );

-- Lecture/écriture totale pour les utilisateurs authentifiés (= toi, l'admin)
drop policy if exists "authenticated full access" on public.projects;
create policy "authenticated full access"
on public.projects for all
to authenticated
using ( true )
with check ( true );

-- 3. STORAGE — bucket "projects" pour les covers
insert into storage.buckets (id, name, public)
values ('projects', 'projects', true)
on conflict (id) do nothing;

-- Lecture publique des images
drop policy if exists "public read project images" on storage.objects;
create policy "public read project images"
on storage.objects for select
using ( bucket_id = 'projects' );

-- Upload réservé aux utilisateurs authentifiés
drop policy if exists "authenticated upload project images" on storage.objects;
create policy "authenticated upload project images"
on storage.objects for insert
to authenticated
with check ( bucket_id = 'projects' );

-- Update / delete réservé aux utilisateurs authentifiés
drop policy if exists "authenticated update project images" on storage.objects;
create policy "authenticated update project images"
on storage.objects for update
to authenticated
using ( bucket_id = 'projects' );

drop policy if exists "authenticated delete project images" on storage.objects;
create policy "authenticated delete project images"
on storage.objects for delete
to authenticated
using ( bucket_id = 'projects' );

-- 4. SEED — les 5 projets initiaux d'Arthur
insert into public.projects (slug, title, year, role, description, description_fr, url, stack, position) values
  ('freedge',   'freedge.app',          2024, 'Fullstack',     'Smart fridge & food-waste app — fullstack build, API design and UI.',     'Application frigo connecté & anti-gaspillage — build fullstack, conception API et UI.', 'https://freedge.app',                       array['React','Node','Postgres'], 1),
  ('asr',       'anne-sophie-rouault.fr', 2024, 'Design + Dev', 'Editorial portfolio site — design, dev and deployment.',                  'Site portfolio éditorial — design, dev et déploiement.',                                'https://anne-sophie-rouault.fr',            array['React','Vite','CMS'],      2),
  ('blf',       'because life festival', 2023, 'Webflow',       'Festival landing — Webflow build with custom interactions.',              'Landing festival — build Webflow avec interactions custom.',                            'https://becauselifefestival.webflow.io/',    array['Webflow','JS','GSAP'],     3),
  ('rebours',   'rebours.studio',       2023, 'Fullstack',     'Studio website with motion-driven layout and content system.',            'Site studio avec layout animé et système de contenu.',                                  'https://rebours.studio',                    array['React','Node','Motion'],   4),
  ('douzoute',  'douzoute',             2025, 'Side project', 'Personal experiment — playground for UI ideas and motion.',                'Expérimentation perso — terrain de jeu pour idées UI et motion.',                       'https://douzoute.arthurbarre.fr',           array['React','Three','Experimental'], 5)
on conflict (slug) do nothing;
