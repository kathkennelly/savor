import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Card } from "@/components/Card";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import { Typography } from "@/components/Typography";
import { colors, spacing } from "@/constants/theme";
import { useAppState } from "@/state/AppProvider";

export default function HomeScreen() {
  const { currentUser, feed, trendingCategories } = useAppState();
  const featured = feed[0];

  return (
    <Screen>
      <View style={styles.header}>
        <Typography variant="overline" color={colors.accent}>
          Good evening, {currentUser.name}
        </Typography>
        <Typography variant="display">Your next quest should take less time than deciding what to do.</Typography>
      </View>

      {featured ? (
        <Card>
          <Typography variant="title">{featured.title}</Typography>
          <Typography variant="body" color={colors.textSecondary}>
            {featured.description}
          </Typography>
          <View style={styles.meta}>
            <Typography variant="caption">{featured.category}</Typography>
            <Typography variant="caption">{featured.locationName}</Typography>
            <Typography variant="caption">{featured.attendeeCount}/{featured.maxAttendees} attending</Typography>
            <Typography variant="caption">{featured.friendEnergy}</Typography>
          </View>
          <View style={styles.actions}>
            <PrimaryButton label="Open quest" onPress={() => router.push(`/quest/${featured.id}`)} />
            <PrimaryButton label="Browse feed" variant="outline" onPress={() => router.push("/(tabs)/explore")} />
          </View>
        </Card>
      ) : null}

      <Card>
        <Typography variant="subtitle">Trending right now</Typography>
        <View style={styles.trendingRow}>
          {trendingCategories.slice(0, 4).map((item) => (
            <View key={item.category} style={styles.trendingChip}>
              <Typography variant="caption">{item.category}</Typography>
            </View>
          ))}
        </View>
      </Card>

      <View style={styles.stack}>
        {feed.slice(1, 4).map((quest) => (
          <Card key={quest.id}>
            <Typography variant="subtitle">{quest.title}</Typography>
            <Typography variant="body" color={colors.textSecondary}>
              {quest.locationName} • hosted by {quest.hostName}
            </Typography>
            <PrimaryButton label="View details" variant="outline" onPress={() => router.push(`/quest/${quest.id}`)} />
          </Card>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.lg,
    gap: spacing.sm
  },
  meta: {
    gap: spacing.xs,
    padding: spacing.md,
    backgroundColor: colors.chip,
    borderRadius: 14
  },
  actions: {
    gap: spacing.sm
  },
  trendingRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm
  },
  trendingChip: {
    backgroundColor: colors.chip,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 999
  },
  stack: {
    gap: spacing.sm,
    marginTop: spacing.md
  }
});
