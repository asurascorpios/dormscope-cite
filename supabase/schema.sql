create table if not exists schools (
  id text primary key,
  name text not null,
  city text not null,
  hero_label text,
  is_featured boolean not null default false
);

alter table schools add column if not exists is_featured boolean not null default false;

create table if not exists halls (
  id text primary key,
  school_id text not null references schools(id) on delete cascade,
  name text not null,
  category text not null check (category in ('On-campus', 'Near campus')),
  rating numeric(3,2) not null default 0,
  review_count integer not null default 0,
  price_band text not null default '$$' check (price_band in ('$$', '$$$')),
  room_types text[] not null default '{}',
  best_for text not null default '',
  summary text not null default '',
  image_label text not null default 'Residence hall image',
  distance jsonb not null default '{}'::jsonb,
  infrastructure jsonb not null default '[]'::jsonb,
  fits jsonb not null default '[]'::jsonb,
  floor_plans jsonb not null default '[]'::jsonb,
  review_breakdown jsonb not null default '{"location":0,"quietness":0,"social":0,"storage":0,"cleanliness":0}'::jsonb
);

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  hall_id text not null references halls(id) on delete cascade,
  title text not null,
  meta text not null,
  score integer not null check (score between 1 and 5),
  text text not null,
  created_at timestamptz not null default now()
);

create or replace function refresh_hall_rating(target_hall_id text)
returns void
language plpgsql
as $$
declare
  avg_score numeric;
  total_reviews integer;
begin
  select coalesce(avg(score), 0), count(*)
  into avg_score, total_reviews
  from reviews
  where hall_id = target_hall_id;

  update halls
  set rating = round(avg_score::numeric, 2),
      review_count = total_reviews
  where id = target_hall_id;
end;
$$;

create or replace function on_reviews_change()
returns trigger
language plpgsql
as $$
begin
  perform refresh_hall_rating(coalesce(new.hall_id, old.hall_id));
  return coalesce(new, old);
end;
$$;

drop trigger if exists reviews_after_change on reviews;
create trigger reviews_after_change
after insert or update or delete on reviews
for each row execute function on_reviews_change();
