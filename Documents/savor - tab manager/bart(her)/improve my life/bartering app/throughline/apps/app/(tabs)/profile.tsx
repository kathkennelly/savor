import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Card } from "@/components/Card";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import { Typography } from "@/components/Typography";
import { colors, spacing } from "@/constants/theme";
import { useAppState } from "@/state/AppProvider";

export default function ProfileScreen() {
  const { currentUser, getBadgesForCurrentUser, stats } = useAppState();
  const badges = getBadgesForCurrentUser();

  return (
    <Screen>
      <Card>
        <Typography variant="display">{currentUser.name}</Typography>
        <Typography variant="body" color={colors.textSecondary}>
          @{currentUser.username} • {currentUser.city}
        </Typography>
        <Typography variant="body">{currentUser.bio}</Typography>
      </Card>

      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <Typography variant="title" color={colors.primary}>
            {currentUser.level}
          </Typography>
          <Typography variant="caption">Level</Typography>
        </Card>
        <Card style={styles.statCard}>
          <Typography variant="title" color={colors.primary}>
            {currentUser.xp}
          </Typography>
          <Typography variant="caption">XP</Typography>
        </Card>
        <Card style={styles.statCard}>
          <Typography variant="title" color={colors.primary}>
            {currentUser.streakCount}
          </Typography>
          <Typography variant="caption">Streak</Typography>
        </Card>
      </View>

      <Card>
        <Typography variant="subtitle">Progress</Typography>
        <Typography variant="body" color={colors.textSecondary}>
          {stats.questsCompleted} completed • {stats.questsJoined} joined • {stats.categoriesCompleted} categories explored
        </Typography>
        <Typography variant="caption" color={colors.textSecondary}>
          {stats.nextLevelXp ? `${stats.nextLevelXp - currentUser.xp} XP to next level` : "Top level reached"}
        </Typography>
        <PrimaryButton label="View badges" variant="outline" onPress={() => router.push("/badges")} />
      </Card>

      <View style={styles.badgeList}>
        {badges.slice(0, 3).map((badge) => (
          <Card key={badge.id}>
            <Typography variant="subtitle">{badge.name}</Typography>
            <Typography variant="body" color={colors.textSecondary}>
              {badge.description}
            </Typography>
            <Typography variant="caption" color={badge.earnedAt ? colors.success : colors.textSecondary}>
              {badge.earnedAt ? `Earned ${new Date(badge.earnedAt).toLocaleDateString()}` : "Locked"}
            </Typography>
          </Card>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginVertical: spacing.md
  },
  statCard: {
    flex: 1
  },
  badgeList: {
    gap: spacing.sm
  }
});
