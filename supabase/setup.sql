create extension if not exists "uuid-ossp";

create table if not exists public.notes (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  content text not null,
  image_url text,
  user_id uuid not null,
  created_at timestamp default now()
);

create index if not exists idx_notes_user_id on public.notes(user_id);
create index if not exists idx_notes_created_at on public.notes(created_at desc);

alter table public.notes enable row level security;

create policy "Users can view their own notes"
on public.notes
for select
using (auth.uid() = user_id);

create policy "Users can insert their own notes"
on public.notes
for insert
with check (auth.uid() = user_id);

create policy "Users can update their own notes"
on public.notes
for update
using (auth.uid() = user_id);

create policy "Users can delete their own notes"
on public.notes
for delete
using (auth.uid() = user_id);

insert into storage.buckets (id, name, public)
values ('note-images', 'note-images', true)
on conflict (id) do nothing;

create policy "Public image access for note-images"
on storage.objects
for select
using (bucket_id = 'note-images');

create policy "Authenticated users can upload note images"
on storage.objects
for insert
to authenticated
with check (bucket_id = 'note-images');
