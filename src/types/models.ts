export type QuestCategory =
  | "Creative"
  | "Social"
  | "Adventure"
  | "Intellectual"
  | "Wellness"
  | "Whimsy";

export type AttendanceStatus = "joined" | "completed" | "cancelled";
export type SocialPreference = "solo-friendly" | "small-group" | "open-to-meeting-people";

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  email: string;
  city: string;
  bio: string;
  avatarUrl?: string;
  level: number;
  xp: number;
  streakCount: number;
  interests: QuestCategory[];
  socialPreference: SocialPreference;
  createdAt: string;
}

export interface Quest {
  id: string;
  hostUserId: string;
  title: string;
  description: string;
  category: QuestCategory;
  vibeTags: string[];
  locationName: string;
  locationAddress: string;
  latitude: number;
  longitude: number;
  startTime: string;
  endTime: string;
  isPublic: boolean;
  maxAttendees: number;
  baseXpReward: number;
  city: string;
  imageHint: string;
  createdAt: string;
}

export interface QuestAttendee {
  id: string;
  questId: string;
  userId: string;
  status: AttendanceStatus;
  joinedAt: string;
  completedAt?: string;
}

export interface QuestProof {
  id: string;
  questId: string;
  userId: string;
  photoUrl: string;
  caption: string;
  submittedAt: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockRule: string;
}

export interface UserBadge {
  id: string;
  userId: string;
  badgeId: string;
  earnedAt: string;
}

export interface OnboardingState {
  completed: boolean;
  welcomeSeen: boolean;
  interestsSelected: boolean;
  preferencesSelected: boolean;
  profileSetupComplete: boolean;
}

export interface AppSession {
  authenticated: boolean;
  currentUserId: string;
}

export interface AppState {
  session: AppSession;
  onboarding: OnboardingState;
  users: UserProfile[];
  quests: Quest[];
  attendees: QuestAttendee[];
  proofs: QuestProof[];
  badges: Badge[];
  userBadges: UserBadge[];
}

export interface QuestFeedItem extends Quest {
  attendeeCount: number;
  friendEnergy: string;
  score: number;
  joined: boolean;
  completed: boolean;
  hostName: string;
}

export interface CreateQuestInput {
  title: string;
  description: string;
  category: QuestCategory;
  vibeTags: string[];
  locationName: string;
  locationAddress: string;
  startTime: string;
  endTime: string;
  maxAttendees: number;
}
