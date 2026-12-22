-- Long Beach School of Yoga website: form submissions and self-serve event listings.
--
-- Everything lives in its own "lbsoy" schema, apart from the My Yoga Network
-- tables. The schema isn't exposed to the API. The website, which holds only the
-- publishable (anon) key, reaches it through the public.lbsoy_* functions below:
--   * add a form submission or a listing (a new listing is always "pending")
--   * read the public details of approved listings
--   * read submissions and approve listings, after signing in at /inbox

create schema lbsoy;
revoke all on schema lbsoy from public, anon, authenticated;

create table lbsoy.leads (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  kind        text not null check (kind in ('lead', 'newsletter')),
  name        text check (char_length(name) <= 120),
  email       text not null check (char_length(email) between 3 and 320),
  phone       text check (char_length(phone) <= 40),
  interest    text check (char_length(interest) <= 60),
  message     text check (char_length(message) <= 4000),
  source      text check (char_length(source) <= 80),
  flagged     boolean not null default false,
  flag_reason text check (char_length(flag_reason) <= 200)
);
comment on table lbsoy.leads is
  'Contact, consultation and newsletter submissions from longbeachschoolofyoga.com. flagged = looked like spam, so the inbox lists it separately.';

create table lbsoy.events (
  id              bigint generated always as identity primary key,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  status          text not null default 'pending' check (status in ('pending', 'approved', 'declined')),
  slug            text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 100),
  title           text not null check (char_length(title) between 3 and 120),
  details         text not null check (char_length(details) between 20 and 3000),
  category        text not null check (category in ('community-class', 'workshop', 'retreat', 'training', 'online', 'wellness-event')),
  host_type       text not null check (host_type in ('graduate', 'partner', 'community')),
  organizer_name  text not null check (char_length(organizer_name) between 2 and 120),
  -- Wall-clock times in America/Los_Angeles.
  event_date      date not null,
  start_time      time not null,
  end_time        time not null check (end_time > start_time),
  repeat_until    date check (repeat_until > event_date and repeat_until <= event_date + 183),
  venue           text not null check (char_length(venue) between 2 and 160),
  street          text check (char_length(street) <= 160),
  neighborhood    text check (char_length(neighborhood) <= 60),
  city            text not null default 'Long Beach' check (char_length(city) <= 60),
  is_online       boolean not null default false,
  price           numeric(8, 2) not null default 0 check (price >= 0),
  price_label     text check (char_length(price_label) <= 60),
  link            text not null check (link ~ '^https?://' and char_length(link) <= 500),
  has_photo       boolean generated always as (photo is not null) stored,
  photo           bytea check (octet_length(photo) <= 800000),
  submitter_name  text not null check (char_length(submitter_name) <= 120),
  submitter_email text not null check (char_length(submitter_email) between 3 and 320),
  flagged         boolean not null default false,
  flag_reason     text check (char_length(flag_reason) <= 200),
  reviewed_at     timestamptz
);
comment on table lbsoy.events is
  'Class and workshop listings sent in through longbeachschoolofyoga.com/events. Only approved rows appear on the site.';
create index events_approved_idx on lbsoy.events (event_date) where status = 'approved';

-- Backstop: no policies, so these stay unreadable even if the schema is exposed later.
alter table lbsoy.leads enable row level security;
alter table lbsoy.events enable row level security;

create function public.lbsoy_add_lead(p jsonb) returns void
language sql security definer set search_path = '' as $$
  insert into lbsoy.leads (kind, name, email, phone, interest, message, source, flagged, flag_reason)
  values (p->>'kind', p->>'name', p->>'email', p->>'phone', p->>'interest', p->>'message',
          p->>'source', coalesce((p->>'flagged')::boolean, false), p->>'flag_reason');
$$;

create function public.lbsoy_add_event(p jsonb) returns void
language sql security definer set search_path = '' as $$
  insert into lbsoy.events (
    slug, title, details, category, host_type, organizer_name, event_date, start_time,
    end_time, repeat_until, venue, street, neighborhood, city, is_online, price,
    price_label, link, photo, submitter_name, submitter_email, flagged, flag_reason)
  values (
    p->>'slug', p->>'title', p->>'details', p->>'category', p->>'host_type',
    p->>'organizer_name', (p->>'event_date')::date, (p->>'start_time')::time,
    (p->>'end_time')::time, (p->>'repeat_until')::date, p->>'venue', p->>'street',
    p->>'neighborhood', coalesce(p->>'city', 'Long Beach'),
    coalesce((p->>'is_online')::boolean, false), coalesce((p->>'price')::numeric, 0),
    p->>'price_label', p->>'link', decode(p->>'photo_base64', 'base64'),
    p->>'submitter_name', p->>'submitter_email',
    coalesce((p->>'flagged')::boolean, false), p->>'flag_reason');
$$;

-- Approved listings, without submitter details or photo bytes.
create function public.lbsoy_public_events() returns json
language sql stable security definer set search_path = '' as $$
  select coalesce(json_agg(e order by e.event_date), '[]'::json) from (
    select slug, title, details, category, host_type, organizer_name, event_date, start_time,
           end_time, repeat_until, venue, street, neighborhood, city, is_online, price,
           price_label, link, has_photo, updated_at
      from lbsoy.events where status = 'approved'
     order by event_date desc limit 1000) e;
$$;

create function public.lbsoy_event_photo(p_slug text) returns text
language sql stable security definer set search_path = '' as $$
  select encode(photo, 'base64') from lbsoy.events
   where slug = p_slug and status = 'approved';
$$;

-- Inbox sign-in. One passcode, chosen by the owner through a single-use setup
-- link. Only hashes are stored.
create table lbsoy.inbox_auth (
  id            boolean primary key default true check (id),
  passcode_hash text,
  setup_hash    text
);
create table lbsoy.inbox_sessions (
  token_hash text primary key,
  expires_at timestamptz not null
);
alter table lbsoy.inbox_auth enable row level security;
alter table lbsoy.inbox_sessions enable row level security;
insert into lbsoy.inbox_auth default values;

create function public.lbsoy_inbox_setup(p_setup_token text, p_passcode text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if p_passcode is null or char_length(p_passcode) < 12 or octet_length(p_passcode) > 72 then
    raise exception 'passcode must be 12 to 72 characters';
  end if;
  update lbsoy.inbox_auth
     set passcode_hash = extensions.crypt(p_passcode, extensions.gen_salt('bf', 10)),
         setup_hash = null
   where setup_hash = encode(sha256(convert_to(p_setup_token, 'UTF8')), 'hex');
  if not found then return false; end if;
  delete from lbsoy.inbox_sessions;
  return true;
end;
$$;

create function public.lbsoy_inbox_login(p_passcode text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  v_hash text;
  v_token text;
begin
  -- One attempt at a time, and a pause on failure, so guessing stays slow.
  perform pg_advisory_xact_lock(7422201);
  select passcode_hash into v_hash from lbsoy.inbox_auth;
  -- "is distinct from" so a null passcode is refused, not skipped over.
  if v_hash is null or extensions.crypt(p_passcode, v_hash) is distinct from v_hash then
    perform pg_sleep(1);
    return null;
  end if;
  v_token := encode(extensions.gen_random_bytes(32), 'hex');
  delete from lbsoy.inbox_sessions where expires_at < now();
  insert into lbsoy.inbox_sessions
  values (encode(sha256(convert_to(v_token, 'UTF8')), 'hex'), now() + interval '30 days');
  return v_token;
end;
$$;

create function lbsoy.inbox_session_ok(p_session text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from lbsoy.inbox_sessions
     where token_hash = encode(sha256(convert_to(p_session, 'UTF8')), 'hex')
       and expires_at > now());
$$;

-- Null when the session isn't valid. Each inbox section is paged on its own, 100
-- at a time, so a run of spam can't push real messages or listings out of reach.
create function public.lbsoy_inbox_list(p_session text, p_page int default 0) returns json
language plpgsql stable security definer set search_path = '' as $$
declare
  v_from bigint := greatest(coalesce(p_page, 0), 0)::bigint * 100;
begin
  if not lbsoy.inbox_session_ok(p_session) then return null; end if;
  return (
    with e as (
      select id, created_at, status, slug, title, details, category, host_type,
             organizer_name, event_date, start_time, end_time, repeat_until, venue, street,
             neighborhood, city, is_online, price, price_label, link, has_photo,
             submitter_name, submitter_email, flagged, flag_reason,
             row_number() over (
               partition by status = 'pending', status = 'pending' and flagged
               order by created_at desc, id desc) as n
        from lbsoy.events),
    l as (
      select id, created_at, kind, name, email, phone, interest, message, source,
             flagged, flag_reason,
             row_number() over (
               partition by flagged, case when flagged then '' else kind end
               order by created_at desc, id desc) as n
        from lbsoy.leads)
    select json_build_object(
      'events', (select coalesce(json_agg(e order by e.n), '[]'::json) from e
                  where e.n > v_from and e.n <= v_from + 100),
      'leads', (select coalesce(json_agg(l order by l.n), '[]'::json) from l
                 where l.n > v_from and l.n <= v_from + 100),
      'more', exists (select 1 from e where e.n > v_from + 100)
           or exists (select 1 from l where l.n > v_from + 100)));
end;
$$;

create function public.lbsoy_inbox_photo(p_session text, p_event_id bigint) returns text
language sql stable security definer set search_path = '' as $$
  select encode(photo, 'base64') from lbsoy.events
   where id = p_event_id and lbsoy.inbox_session_ok(p_session);
$$;

-- Returns the slug, or null when the session or listing isn't valid.
create function public.lbsoy_inbox_review(p_session text, p_event_id bigint, p_status text) returns text
language plpgsql security definer set search_path = '' as $$
declare v_slug text;
begin
  if not lbsoy.inbox_session_ok(p_session) then return null; end if;
  if p_status not in ('approved', 'declined') then
    raise exception 'status must be approved or declined';
  end if;
  update lbsoy.events
     set status = p_status, reviewed_at = now(), updated_at = now()
   where id = p_event_id returning slug into v_slug;
  return v_slug;
end;
$$;

revoke all on function public.lbsoy_add_lead(jsonb),
                       public.lbsoy_add_event(jsonb),
                       public.lbsoy_public_events(),
                       public.lbsoy_event_photo(text),
                       public.lbsoy_inbox_setup(text, text),
                       public.lbsoy_inbox_login(text),
                       lbsoy.inbox_session_ok(text),
                       public.lbsoy_inbox_list(text, int),
                       public.lbsoy_inbox_photo(text, bigint),
                       public.lbsoy_inbox_review(text, bigint, text)
  from public, anon, authenticated;
grant execute on function public.lbsoy_add_lead(jsonb),
                          public.lbsoy_add_event(jsonb),
                          public.lbsoy_public_events(),
                          public.lbsoy_event_photo(text),
                          public.lbsoy_inbox_setup(text, text),
                          public.lbsoy_inbox_login(text),
                          public.lbsoy_inbox_list(text, int),
                          public.lbsoy_inbox_photo(text, bigint),
                          public.lbsoy_inbox_review(text, bigint, text)
  to anon;
