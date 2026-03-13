-- SideQuest MVP schema
-- Run this in your Supabase SQL editor before seeding


-- USERS
create table if not exists users (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  username      text unique,
  email         text unique,
  city          text,
  bio           text,
  avatar_url    text,
  level         int default 1,
  xp            int default 0,
  streak_count  int default 0,
  created_at    timestamptz default now()
);

-- QUESTS
create table if not exists quests (
  id               uuid primary key default gen_random_uuid(),
  host_user_id     uuid references users(id) on delete set null,
  title            text not null,
  description      text,
  category         text not null check (category in ('Creative','Social','Adventure','Intellectual','Wellness','Whimsy')),
  vibe_tags        text[],
  location_name    text,
  location_address text,
  latitude         numeric,
  longitude        numeric,
  start_time       timestamptz,
  end_time         timestamptz,
  is_public        boolean default true,
  max_attendees    int,
  base_xp_reward   int default 25,
  created_at       timestamptz default now()
);

-- QUEST ATTENDEES
create table if not exists quest_attendees (
  id           uuid primary key default gen_random_uuid(),
  quest_id     uuid references quests(id) on delete cascade,
  user_id      uuid references users(id) on delete cascade,
  status       text default 'joined' check (status in ('joined','completed','cancelled')),
  joined_at    timestamptz default now(),
  completed_at timestamptz,
  unique (quest_id, user_id)
);

-- QUEST PROOF
create table if not exists quest_proof (
  id                uuid primary key default gen_random_uuid(),
  quest_id          uuid references quests(id) on delete cascade,
  user_id           uuid references users(id) on delete cascade,
  photo_url         text not null,
  checkin_latitude  numeric,
  checkin_longitude numeric,
  submitted_at      timestamptz default now(),
  unique (quest_id, user_id)
);

-- XP EVENTS
create table if not exists xp_events (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references users(id) on delete cascade,
  quest_id    uuid references quests(id) on delete set null,
  event_type  text not null check (event_type in ('join','complete','host','first_category','with_friends')),
  xp_awarded  int not null,
  created_at  timestamptz default now()
);

-- BADGES
create table if not exists badges (
  id           uuid primary key default gen_random_uuid(),
  name         text unique not null,
  description  text,
  icon         text,
  unlock_rule  text not null
);

-- USER BADGES
create table if not exists user_badges (
  id        uuid primary key default gen_random_uuid(),
  user_id   uuid references users(id) on delete cascade,
  badge_id  uuid references badges(id) on delete cascade,
  earned_at timestamptz default now(),
  unique (user_id, badge_id)
);

-- LEVEL THRESHOLDS
create table if not exists level_thresholds (
  level   int primary key,
  xp_min  int not null,
  xp_max  int,
  label   text
);

insert into level_thresholds (level, xp_min, xp_max, label) values
  (1, 0, 49, 'Wanderer'),
  (2, 50, 149, 'Explorer'),
  (3, 150, 299, 'Adventurer'),
  (4, 300, 499, 'Champion'),
  (5, 500, null, 'Legend')
on conflict do nothing;
