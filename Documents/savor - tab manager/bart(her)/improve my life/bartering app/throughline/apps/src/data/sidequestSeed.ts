import type { AppState, Badge, Quest, QuestAttendee, QuestCategory, UserProfile } from "@/types/models";

const now = new Date("2026-03-13T18:00:00.000Z");

function hoursFromNow(hours: number) {
  return new Date(now.getTime() + hours * 60 * 60 * 1000).toISOString();
}

function makeQuest(
  id: string,
  hostUserId: string,
  category: QuestCategory,
  title: string,
  description: string,
  vibeTags: string[],
  locationName: string,
  locationAddress: string,
  hoursUntilStart: number,
  durationHours: number,
  imageHint: string,
  maxAttendees = 8
): Quest {
  return {
    id,
    hostUserId,
    title,
    description,
    category,
    vibeTags,
    locationName,
    locationAddress,
    latitude: 37.7749,
    longitude: -122.4194,
    startTime: hoursFromNow(hoursUntilStart),
    endTime: hoursFromNow(hoursUntilStart + durationHours),
    isPublic: true,
    maxAttendees,
    baseXpReward: 25,
    city: "San Francisco",
    imageHint,
    createdAt: hoursFromNow(hoursUntilStart - 12)
  };
}

const users: UserProfile[] = [
  {
    id: "user-demo",
    name: "You",
    username: "sidequester",
    email: "demo@sidequest.app",
    city: "San Francisco",
    bio: "Chasing more stories, fewer screenshots.",
    level: 1,
    xp: 35,
    streakCount: 1,
    interests: ["Creative", "Adventure", "Whimsy"],
    socialPreference: "small-group",
    createdAt: now.toISOString()
  },
  {
    id: "user-rhea",
    name: "Rhea Park",
    username: "rheality",
    email: "rhea@example.com",
    city: "San Francisco",
    bio: "I host low-pressure quests for curious people.",
    level: 4,
    xp: 338,
    streakCount: 4,
    interests: ["Creative", "Social", "Intellectual"],
    socialPreference: "open-to-meeting-people",
    createdAt: now.toISOString()
  },
  {
    id: "user-noah",
    name: "Noah Chen",
    username: "noahmaps",
    email: "noah@example.com",
    city: "San Francisco",
    bio: "Walking every neighborhood one weird stop at a time.",
    level: 3,
    xp: 220,
    streakCount: 2,
    interests: ["Adventure", "Whimsy", "Wellness"],
    socialPreference: "solo-friendly",
    createdAt: now.toISOString()
  }
];

const quests: Quest[] = [
  makeQuest(
    "quest-1",
    "user-rhea",
    "Creative",
    "Midnight Ceramics Warmup",
    "Try a beginner-friendly wheel session, then swap your crooked masterpieces over tea.",
    ["hands-on", "cozy", "beginner-friendly"],
    "Clayroom Studio",
    "Mission District, San Francisco",
    3,
    2,
    "earthy studio"
  ),
  makeQuest(
    "quest-2",
    "user-noah",
    "Adventure",
    "Lands End Golden Hour Loop",
    "A brisk cliffside walk timed for sunset with an optional hot chocolate stop after.",
    ["sunset", "movement", "scenic"],
    "Lands End Lookout",
    "680 Point Lobos Ave, San Francisco",
    20,
    2,
    "coastal cliffs",
    10
  ),
  makeQuest(
    "quest-3",
    "user-rhea",
    "Social",
    "Tiny Trivia at a Natural Wine Bar",
    "Join a rotating team of strangers for one round of pub trivia and leave before it drags.",
    ["playful", "conversation", "night-out"],
    "Buddy Wine",
    "Valencia St, San Francisco",
    28,
    2,
    "warm candlelit bar",
    6
  ),
  makeQuest(
    "quest-4",
    "user-noah",
    "Whimsy",
    "Find the City's Best View Bench",
    "A micro-quest to walk, compare two overlooked overlooks, and vote on the superior bench.",
    ["odd", "micro-adventure", "urban"],
    "Ina Coolbrith Park",
    "Taylor St, San Francisco",
    8,
    1,
    "city overlook",
    5
  ),
  makeQuest(
    "quest-5",
    "user-rhea",
    "Intellectual",
    "AI Salon, No Panels",
    "A hosted discussion on one sharp idea in AI, capped at 12 people and zero networking theater.",
    ["discussion", "ideas", "curious"],
    "Manny's",
    "3092 16th St, San Francisco",
    44,
    2,
    "salon table",
    12
  ),
  makeQuest(
    "quest-6",
    "user-noah",
    "Wellness",
    "Cold Plunge Accountability Club",
    "Meet at the edge, count down together, and earn your coffee the hard way.",
    ["bold", "morning", "energy"],
    "Aquatic Park",
    "Marina Blvd, San Francisco",
    14,
    1,
    "foggy waterfront",
    8
  )
];

const attendees: QuestAttendee[] = [
  {
    id: "att-1",
    questId: "quest-1",
    userId: "user-rhea",
    status: "joined",
    joinedAt: hoursFromNow(-4)
  },
  {
    id: "att-2",
    questId: "quest-2",
    userId: "user-noah",
    status: "joined",
    joinedAt: hoursFromNow(-1)
  },
  {
    id: "att-3",
    questId: "quest-4",
    userId: "user-noah",
    status: "joined",
    joinedAt: hoursFromNow(-2)
  },
  {
    id: "att-4",
    questId: "quest-3",
    userId: "user-rhea",
    status: "joined",
    joinedAt: hoursFromNow(-3)
  },
  {
    id: "att-5",
    questId: "quest-2",
    userId: "user-demo",
    status: "completed",
    joinedAt: hoursFromNow(-24),
    completedAt: hoursFromNow(-22)
  }
];

const badges: Badge[] = [
  { id: "badge-first", name: "First Quest", description: "Complete your first quest.", icon: "spark", unlockRule: "1 completion" },
  { id: "badge-weekend", name: "Weekend Hero", description: "Complete a quest on a weekend.", icon: "sun", unlockRule: "weekend completion" },
  { id: "badge-connector", name: "Connector", description: "Complete a quest with other attendees.", icon: "link", unlockRule: "group completion" },
  { id: "badge-creative", name: "Creative Soul", description: "Complete two Creative quests.", icon: "palette", unlockRule: "2 creative completions" },
  { id: "badge-city", name: "City Explorer", description: "Complete quests in three categories.", icon: "map", unlockRule: "3 categories completed" }
];

export function createInitialAppState(): AppState {
  return {
    session: {
      authenticated: false,
      currentUserId: "user-demo"
    },
    onboarding: {
      completed: false,
      welcomeSeen: false,
      interestsSelected: false,
      preferencesSelected: false,
      profileSetupComplete: false
    },
    users,
    quests,
    attendees,
    proofs: [],
    badges,
    userBadges: [
      {
        id: "user-badge-first",
        userId: "user-demo",
        badgeId: "badge-first",
        earnedAt: hoursFromNow(-22)
      }
    ]
  };
}
