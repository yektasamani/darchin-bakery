-- Run this once in the Supabase SQL Editor (Project > SQL Editor > New query)

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  items jsonb not null,
  fulfillment text not null check (fulfillment in ('pickup', 'ship')),
  requested_date date not null,
  contact jsonb not null,
  shipping_address jsonb,
  notes text,
  status text not null default 'requested'
    check (status in ('requested', 'confirmed', 'fulfilled', 'cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists waitlist_subscribers (
  email text primary key,
  source text,
  created_at timestamptz not null default now()
);

-- RLS on, no policies defined: anon/authenticated clients get denied by
-- default. The app only ever talks to these tables via the service_role
-- key (server-side, in the API routes), which always bypasses RLS.
alter table orders enable row level security;
alter table contact_messages enable row level security;
alter table waitlist_subscribers enable row level security;

-- service_role bypasses RLS but still needs explicit table privileges.
grant select, insert, update on public.orders to service_role;
grant select, insert on public.contact_messages to service_role;
grant select, insert, update on public.waitlist_subscribers to service_role;
