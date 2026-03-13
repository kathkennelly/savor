-- SideQuest seed data — San Francisco
-- Run AFTER schema.sql and AFTER enabling RLS policies.

insert into badges (id, name, description, icon, unlock_rule) values
  ('b0000001-0000-0000-0000-000000000001', 'First Quest', 'Completed your very first quest', 'map', 'Complete 1 quest'),
  ('b0000001-0000-0000-0000-000000000002', 'Weekend Hero', 'Completed a quest on a Saturday or Sunday', 'sun', 'Complete a quest on a weekend'),
  ('b0000001-0000-0000-0000-000000000003', 'Connector', 'Joined a quest with 3 or more other people', 'link', 'Attend a quest with 3+ attendees'),
  ('b0000001-0000-0000-0000-000000000004', 'Creative Soul', 'Completed a Creative category quest', 'palette', 'Complete 1 Creative quest'),
  ('b0000001-0000-0000-0000-000000000005', 'Sunset Chaser', 'Completed a Whimsy quest after 5 pm', 'sunset', 'Complete a Whimsy quest after 17:00'),
  ('b0000001-0000-0000-0000-000000000006', 'Social Sprinter', 'Completed 3 Social quests in a week', 'bolt', 'Complete 3 Social quests within 7 days'),
  ('b0000001-0000-0000-0000-000000000007', 'City Explorer', 'Completed quests in 3 different neighborhoods', 'city', 'Complete quests in 3+ distinct locations')
on conflict (name) do nothing;

insert into users (id, name, username, email, city, bio, level, xp, streak_count) values
  ('u0000001-0000-0000-0000-000000000001', 'Kath', 'kath', 'kath@example.com', 'San Francisco', 'Curious city explorer and quest collector.', 2, 85, 3),
  ('u0000001-0000-0000-0000-000000000002', 'Maya', 'maya', 'maya@example.com', 'San Francisco', 'Loves live music, pottery, and cold plunges.', 3, 170, 5),
  ('u0000001-0000-0000-0000-000000000003', 'Priya', 'priya', 'priya@example.com', 'San Francisco', 'Design nerd. Coffee snob. Dance floor regular.', 2, 60, 2)
on conflict do nothing;
