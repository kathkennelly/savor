import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { createInitialAppState } from "@/data/sidequestSeed";
import { loadAppState, saveAppState } from "@/services/storage";
import type {
  AppState,
  CreateQuestInput,
  Quest,
  QuestCategory,
  QuestFeedItem,
  SocialPreference,
  UserProfile
} from "@/types/models";

interface CompleteQuestInput {
  questId: string;
  caption: string;
  photoUrl?: string;
}

interface AppContextValue {
  initialized: boolean;
  state: AppState;
  currentUser: UserProfile;
  feed: QuestFeedItem[];
  trendingCategories: Array<{ category: QuestCategory; count: number }>;
  signInAsDemoUser: () => void;
  finishWelcome: () => void;
  saveInterests: (interests: QuestCategory[]) => void;
  saveSocialPreference: (preference: SocialPreference) => void;
  saveProfileSetup: (profile: { name: string; username: string; bio: string }) => void;
  getQuestById: (questId: string) => QuestFeedItem | undefined;
  getAttendeesForQuest: (questId: string) => UserProfile[];
  joinQuest: (questId: string) => void;
  completeQuest: (input: CompleteQuestInput) => void;
  createQuest: (input: CreateQuestInput) => string;
  getBadgesForCurrentUser: () => Array<{ id: string; name: string; description: string; icon: string; earnedAt?: string }>;
  stats: {
    questsCompleted: number;
    questsJoined: number;
    categoriesCompleted: number;
    nextLevelXp: number | null;
  };
}

const AppContext = createContext<AppContextValue | null>(null);

function getLevelFromXp(xp: number) {
  if (xp >= 500) return 5;
  if (xp >= 300) return 4;
  if (xp >= 150) return 3;
  if (xp >= 50) return 2;
  return 1;
}

function nextLevelXp(level: number) {
  if (level === 1) return 50;
  if (level === 2) return 150;
  if (level === 3) return 300;
  if (level === 4) return 500;
  return null;
}

function uniq<T>(values: T[]) {
  return Array.from(new Set(values));
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [initialized, setInitialized] = useState(false);
  const [state, setState] = useState<AppState>(createInitialAppState());

  useEffect(() => {
    async function bootstrap() {
      const persisted = await loadAppState();
      if (persisted) {
        setState(persisted);
      }
      setInitialized(true);
    }

    void bootstrap();
  }, []);

  useEffect(() => {
    if (!initialized) return;
    void saveAppState(state);
  }, [initialized, state]);

  const currentUser = useMemo(() => {
    return state.users.find((user) => user.id === state.session.currentUserId) ?? state.users[0];
  }, [state.session.currentUserId, state.users]);

  const feed = useMemo<QuestFeedItem[]>(() => {
    return state.quests
      .map((quest) => {
        const questAttendees = state.attendees.filter((attendee) => attendee.questId === quest.id);
        const joined = questAttendees.some((attendee) => attendee.userId === currentUser.id);
        const completed = questAttendees.some(
          (attendee) => attendee.userId === currentUser.id && attendee.status === "completed"
        );
        const interestMatch = currentUser.interests.includes(quest.category) ? 3 : 0;
        const soonBonus = new Date(quest.startTime).getTime() - Date.now() < 72 * 60 * 60 * 1000 ? 2 : 0;
        const socialBonus = questAttendees.length > 2 ? 2 : 1;
        const score = interestMatch + soonBonus + socialBonus + (joined ? 1 : 0);
        const hostName = state.users.find((user) => user.id === quest.hostUserId)?.name ?? "Host";

        return {
          ...quest,
          attendeeCount: questAttendees.length,
          friendEnergy: questAttendees.length > 3 ? "Trending with a small party" : "Open for a low-pressure join",
          score,
          joined,
          completed,
          hostName
        };
      })
      .sort((left, right) => right.score - left.score || left.startTime.localeCompare(right.startTime));
  }, [currentUser.id, currentUser.interests, state.attendees, state.quests, state.users]);

  const trendingCategories = useMemo(() => {
    return uniq(feed.map((item) => item.category))
      .map((category) => ({
        category,
        count: feed.filter((item) => item.category === category).length
      }))
      .sort((left, right) => right.count - left.count);
  }, [feed]);

  const signInAsDemoUser = () => {
    setState((prev) => ({
      ...prev,
      session: {
        ...prev.session,
        authenticated: true
      }
    }));
  };

  const finishWelcome = () => {
    setState((prev) => ({
      ...prev,
      onboarding: {
        ...prev.onboarding,
        welcomeSeen: true
      }
    }));
  };

  const saveInterests = (interests: QuestCategory[]) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((user) =>
        user.id === prev.session.currentUserId ? { ...user, interests } : user
      ),
      onboarding: {
        ...prev.onboarding,
        interestsSelected: true
      }
    }));
  };

  const saveSocialPreference = (preference: SocialPreference) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((user) =>
        user.id === prev.session.currentUserId ? { ...user, socialPreference: preference } : user
      ),
      onboarding: {
        ...prev.onboarding,
        preferencesSelected: true
      }
    }));
  };

  const saveProfileSetup = (profile: { name: string; username: string; bio: string }) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((user) =>
        user.id === prev.session.currentUserId
          ? { ...user, name: profile.name, username: profile.username, bio: profile.bio }
          : user
      ),
      onboarding: {
        ...prev.onboarding,
        profileSetupComplete: true,
        completed: true
      }
    }));
  };

  const getQuestById = (questId: string) => {
    return feed.find((quest) => quest.id === questId);
  };

  const getAttendeesForQuest = (questId: string) => {
    const attendeeUserIds = state.attendees
      .filter((attendee) => attendee.questId === questId && attendee.status !== "cancelled")
      .map((attendee) => attendee.userId);
    return state.users.filter((user) => attendeeUserIds.includes(user.id));
  };

  const awardBadges = (draft: AppState) => {
    const completions = draft.attendees.filter(
      (attendee) => attendee.userId === draft.session.currentUserId && attendee.status === "completed"
    );
    const completedQuestIds = completions.map((attendee) => attendee.questId);
    const completedQuests = draft.quests.filter((quest) => completedQuestIds.includes(quest.id));
    const earnedBadgeIds = draft.userBadges
      .filter((badge) => badge.userId === draft.session.currentUserId)
      .map((badge) => badge.badgeId);
    const completedCategories = uniq(completedQuests.map((quest) => quest.category));
    const creativeCount = completedQuests.filter((quest) => quest.category === "Creative").length;
    const hasGroupCompletion = completedQuests.some((quest) => {
      const attendeeCount = draft.attendees.filter((attendee) => attendee.questId === quest.id).length;
      return attendeeCount >= 2;
    });
    const weekendCompletion = completions.some((completion) => {
      const day = new Date(completion.completedAt ?? "").getDay();
      return day === 0 || day === 6;
    });

    const nextBadges: string[] = [];
    if (completions.length >= 1) nextBadges.push("badge-first");
    if (weekendCompletion) nextBadges.push("badge-weekend");
    if (hasGroupCompletion) nextBadges.push("badge-connector");
    if (creativeCount >= 2) nextBadges.push("badge-creative");
    if (completedCategories.length >= 3) nextBadges.push("badge-city");

    nextBadges.forEach((badgeId) => {
      if (earnedBadgeIds.includes(badgeId)) return;
      draft.userBadges.push({
        id: `user-badge-${badgeId}-${Date.now()}`,
        userId: draft.session.currentUserId,
        badgeId,
        earnedAt: new Date().toISOString()
      });
    });
  };

  const joinQuest = (questId: string) => {
    setState((prev) => {
      const alreadyJoined = prev.attendees.some(
        (attendee) => attendee.questId === questId && attendee.userId === prev.session.currentUserId
      );
      if (alreadyJoined) return prev;

      const nextUsers = prev.users.map((user) => {
        if (user.id !== prev.session.currentUserId) return user;
        const xp = user.xp + 5;
        return {
          ...user,
          xp,
          level: getLevelFromXp(xp)
        };
      });

      return {
        ...prev,
        users: nextUsers,
        attendees: [
          ...prev.attendees,
          {
            id: `attendee-${Date.now()}`,
            questId,
            userId: prev.session.currentUserId,
            status: "joined",
            joinedAt: new Date().toISOString()
          }
        ]
      };
    });
  };

  const completeQuest = (input: CompleteQuestInput) => {
    setState((prev) => {
      const nextState: AppState = {
        ...prev,
        users: [...prev.users],
        attendees: prev.attendees.map((attendee) =>
          attendee.questId === input.questId && attendee.userId === prev.session.currentUserId
            ? {
                ...attendee,
                status: "completed",
                completedAt: new Date().toISOString()
              }
            : attendee
        ),
        proofs: [
          ...prev.proofs,
          {
            id: `proof-${Date.now()}`,
            questId: input.questId,
            userId: prev.session.currentUserId,
            photoUrl: input.photoUrl?.trim() || "demo-proof://photo",
            caption: input.caption,
            submittedAt: new Date().toISOString()
          }
        ],
        badges: prev.badges,
        userBadges: [...prev.userBadges]
      };

      nextState.users = nextState.users.map((user) => {
        if (user.id !== prev.session.currentUserId) return user;
        const quest = prev.quests.find((item) => item.id === input.questId);
        const categoryFirst = prev.attendees
          .filter((attendee) => attendee.userId === prev.session.currentUserId && attendee.status === "completed")
          .map((attendee) => prev.quests.find((candidate) => candidate.id === attendee.questId)?.category)
          .filter(Boolean);
        const xpBonus = categoryFirst.includes(quest?.category) ? 0 : 15;
        const attendeeCount = prev.attendees.filter((attendee) => attendee.questId === input.questId).length;
        const socialBonus = attendeeCount >= 2 ? 10 : 0;
        const xp = user.xp + (quest?.baseXpReward ?? 25) + xpBonus + socialBonus;

        return {
          ...user,
          xp,
          level: getLevelFromXp(xp),
          streakCount: user.streakCount + 1
        };
      });

      awardBadges(nextState);
      return nextState;
    });
  };

  const createQuest = (input: CreateQuestInput) => {
    const questId = `quest-${Date.now()}`;
    setState((prev) => {
      const quest: Quest = {
        id: questId,
        hostUserId: prev.session.currentUserId,
        title: input.title,
        description: input.description,
        category: input.category,
        vibeTags: input.vibeTags,
        locationName: input.locationName,
        locationAddress: input.locationAddress,
        latitude: 37.7749,
        longitude: -122.4194,
        startTime: input.startTime,
        endTime: input.endTime,
        isPublic: true,
        maxAttendees: input.maxAttendees,
        baseXpReward: 25,
        city: currentUser.city,
        imageHint: input.category.toLowerCase(),
        createdAt: new Date().toISOString()
      };

      return {
        ...prev,
        quests: [quest, ...prev.quests],
        attendees: [
          ...prev.attendees,
          {
            id: `attendee-host-${Date.now()}`,
            questId,
            userId: prev.session.currentUserId,
            status: "joined",
            joinedAt: new Date().toISOString()
          }
        ]
      };
    });
    return questId;
  };

  const getBadgesForCurrentUser = () => {
    const earned = state.userBadges.filter((badge) => badge.userId === currentUser.id);
    return state.badges.map((badge) => ({
      id: badge.id,
      name: badge.name,
      description: badge.description,
      icon: badge.icon,
      earnedAt: earned.find((entry) => entry.badgeId === badge.id)?.earnedAt
    }));
  };

  const stats = useMemo(() => {
    const joined = state.attendees.filter((attendee) => attendee.userId === currentUser.id);
    const completed = joined.filter((attendee) => attendee.status === "completed");
    const completedCategories = uniq(
      completed
        .map((attendee) => state.quests.find((quest) => quest.id === attendee.questId)?.category)
        .filter(Boolean)
    );

    return {
      questsCompleted: completed.length,
      questsJoined: joined.length,
      categoriesCompleted: completedCategories.length,
      nextLevelXp: nextLevelXp(currentUser.level)
    };
  }, [currentUser.id, currentUser.level, state.attendees, state.quests]);

  const value = useMemo<AppContextValue>(
    () => ({
      initialized,
      state,
      currentUser,
      feed,
      trendingCategories,
      signInAsDemoUser,
      finishWelcome,
      saveInterests,
      saveSocialPreference,
      saveProfileSetup,
      getQuestById,
      getAttendeesForQuest,
      joinQuest,
      completeQuest,
      createQuest,
      getBadgesForCurrentUser,
      stats
    }),
    [initialized, state, currentUser, feed, trendingCategories, stats]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppState must be used within AppProvider");
  }
  return context;
}
