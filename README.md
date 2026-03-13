# SideQuest (Expo MVP)

Local-first Expo prototype for a social discovery app that turns city plans into playable quests.

## Built in this workspace

- Demo auth entry
- Multi-step onboarding for interests, social preference, and profile setup
- Personalized quest feed with seeded San Francisco quests
- Quest detail, join flow, attendees view, and proof submission
- XP, level, streak, and badge progression
- Quest creation flow that follows the Supabase handoff shape
- AsyncStorage persistence for the full app state

## Tech

- Expo + React Native + TypeScript
- Expo Router
- React Context for app state
- AsyncStorage for local persistence
- Supabase schema and SQL handoff kept in `supabase/`

## Run

```bash
npm install
npm run start
```

## Notes

- This build uses seeded local data instead of live Supabase auth, storage, and queries.
- The route structure mirrors the handoff: auth, onboarding, tabs, quest detail/completion, and badges.
- `supabase/schema.sql`, `supabase/policies.sql`, and `supabase/seed.sql` remain available for the backend phase.
