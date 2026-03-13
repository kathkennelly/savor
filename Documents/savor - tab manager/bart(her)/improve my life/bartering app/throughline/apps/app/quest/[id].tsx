import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Card } from "@/components/Card";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import { Typography } from "@/components/Typography";
import { colors, spacing } from "@/constants/theme";
import { useAppState } from "@/state/AppProvider";

export default function QuestDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getQuestById, joinQuest } = useAppState();
  const quest = typeof id === "string" ? getQuestById(id) : undefined;

  if (!quest) {
    return (
      <Screen>
        <Card>
          <Typography variant="title">Quest not found</Typography>
          <PrimaryButton label="Back to feed" onPress={() => router.replace("/(tabs)/explore")} />
        </Card>
      </Screen>
    );
  }

  return (
    <Screen>
      <Card>
        <Typography variant="overline" color={colors.accent}>
          {quest.category}
        </Typography>
        <Typography variant="display">{quest.title}</Typography>
        <Typography variant="body" color={colors.textSecondary}>
          {quest.description}
        </Typography>
        <View style={styles.metaBox}>
          <Typography variant="caption">Hosted by {quest.hostName}</Typography>
          <Typography variant="caption">{quest.locationName}</Typography>
          <Typography variant="caption">{quest.locationAddress}</Typography>
          <Typography variant="caption">{new Date(quest.startTime).toLocaleString()}</Typography>
          <Typography variant="caption">{quest.attendeeCount}/{quest.maxAttendees} attending</Typography>
        </View>
        <Typography variant="subtitle">Vibe tags</Typography>
        <View style={styles.tags}>
          {quest.vibeTags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Typography variant="caption">{tag}</Typography>
            </View>
          ))}
        </View>
        <View style={styles.actions}>
          {!quest.joined ? (
            <PrimaryButton
              label="Join quest (+5 XP)"
              onPress={() => {
                joinQuest(quest.id);
                router.replace(`/quest/${quest.id}`);
              }}
            />
          ) : null}
          <PrimaryButton label="See attendees" variant="outline" onPress={() => router.push(`/quest/attendees?questId=${quest.id}`)} />
          {quest.joined ? (
            <PrimaryButton label="Submit proof" variant="outline" onPress={() => router.push(`/quest/complete?questId=${quest.id}`)} />
          ) : null}
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  metaBox: {
    backgroundColor: colors.chip,
    borderRadius: 14,
    padding: spacing.md,
    gap: spacing.xs
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm
  },
  tag: {
    backgroundColor: colors.chip,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 999
  },
  actions: {
    gap: spacing.sm
  }
});
