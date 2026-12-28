
-- Hardened Supabase schema for Ahmed Oukali Portfolio Contact Form
-- IMPORTANT: Run this inside the Supabase SQL Editor only. Do NOT upload this file to your public website host.

create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(btrim(name)) between 1 and 100),
  email text not null check (
    char_length(btrim(email)) between 5 and 160
    and btrim(email) ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  ),
  message text not null check (char_length(btrim(message)) between 2 and 2000),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

-- Lock down all default permissions so public visitors cannot read, update, or delete messages
revoke all on table public.contact_messages from anon, authenticated;
grant insert (name, email, message) on table public.contact_messages to anon, authenticated;

drop policy if exists "allow_public_insert_only" on public.contact_messages;
create policy "allow_public_insert_only"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (
    char_length(btrim(name)) between 1 and 100
    and char_length(btrim(email)) between 5 and 160
    and char_length(btrim(message)) between 2 and 2000
  );
