-- SideQuest Row Level Security policies
-- Run AFTER schema.sql.

alter table users enable row level security;
alter table quests enable row level security;
alter table quest_attendees enable row level security;
alter table quest_proof enable row level security;
alter table xp_events enable row level security;
alter table badges enable row level security;
alter table user_badges enable row level security;
alter table level_thresholds enable row level security;

create policy "users: authenticated can read all"
  on users for select
  to authenticated
  using (true);

create policy "users: owner can update"
  on users for update
  to authenticated
  using (auth.uid() = id);

create policy "users: owner can insert own row"
  on users for insert
  to authenticated
  with check (auth.uid() = id);

create policy "quests: authenticated can read public"
  on quests for select
  to authenticated
  using (is_public = true);

create policy "quests: host can read own private"
  on quests for select
  to authenticated
  using (host_user_id = auth.uid());

create policy "quests: authenticated can insert"
  on quests for insert
  to authenticated
  with check (host_user_id = auth.uid());

create policy "quests: host can update"
  on quests for update
  to authenticated
  using (host_user_id = auth.uid());

create policy "quests: host can delete"
  on quests for delete
  to authenticated
  using (host_user_id = auth.uid());

create policy "quest_attendees: authenticated can read"
  on quest_attendees for select
  to authenticated
  using (true);

create policy "quest_attendees: user can join"
  on quest_attendees for insert
  to authenticated
  with check (user_id = auth.uid());

create policy "quest_attendees: user can update own"
  on quest_attendees for update
  to authenticated
  using (user_id = auth.uid());

create policy "quest_attendees: user can leave"
  on quest_attendees for delete
  to authenticated
  using (user_id = auth.uid());

create policy "quest_proof: authenticated can read"
  on quest_proof for select
  to authenticated
  using (true);

create policy "quest_proof: user can insert own"
  on quest_proof for insert
  to authenticated
  with check (user_id = auth.uid());

create policy "xp_events: user can read own"
  on xp_events for select
  to authenticated
  using (user_id = auth.uid());

create policy "badges: anyone can read"
  on badges for select
  to authenticated
  using (true);

create policy "user_badges: authenticated can read"
  on user_badges for select
  to authenticated
  using (true);

create policy "level_thresholds: anyone can read"
  on level_thresholds for select
  to authenticated
  using (true);
