import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Card } from "@/components/Card";
import { EmptyState } from "@/components/StateBlocks";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import { Typography } from "@/components/Typography";
import { colors, spacing } from "@/constants/theme";
import { useAppState } from "@/state/AppProvider";

export default function ExploreScreen() {
  const { feed } = useAppState();

  return (
    <Screen>
      <View style={styles.header}>
        <Typography variant="display">Quest feed</Typography>
        <Typography variant="body" color={colors.textSecondary}>
          Ranked by interest match, timing, and social momentum.
        </Typography>
      </View>

      <View style={styles.list}>
        {feed.length === 0 ? (
          <EmptyState title="No quests yet" body="Create the first quest to seed the city." />
        ) : (
          feed.map((quest) => (
            <Card key={quest.id}>
              <Typography variant="overline" color={colors.accent}>
                {quest.category}
              </Typography>
              <Typography variant="subtitle">{quest.title}</Typography>
              <Typography variant="body" color={colors.textSecondary}>
                {quest.description}
              </Typography>
              <Typography variant="caption" color={colors.textSecondary}>
                {new Date(quest.startTime).toLocaleString()} • {quest.locationAddress}
              </Typography>
              <Typography variant="caption">{quest.attendeeCount}/{quest.maxAttendees} attending</Typography>
              <PrimaryButton label="Open quest" onPress={() => router.push(`/quest/${quest.id}`)} />
            </Card>
          ))
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.sm,
    marginBottom: spacing.lg
  },
  list: {
    gap: spacing.sm
  }
});
