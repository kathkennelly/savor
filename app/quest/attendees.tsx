import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { Card } from "@/components/Card";
import { EmptyState } from "@/components/StateBlocks";
import { Screen } from "@/components/Screen";
import { Typography } from "@/components/Typography";
import { colors } from "@/constants/theme";
import { useAppState } from "@/state/AppProvider";

export default function AttendeesScreen() {
  const { questId } = useLocalSearchParams<{ questId: string }>();
  const { getAttendeesForQuest, getQuestById } = useAppState();
  const attendees = typeof questId === "string" ? getAttendeesForQuest(questId) : [];
  const quest = typeof questId === "string" ? getQuestById(questId) : undefined;

  return (
    <Screen>
      <Card>
        <Typography variant="display">{quest?.title ?? "Attendees"}</Typography>
        <Typography variant="body" color={colors.textSecondary}>
          Current party for this quest.
        </Typography>
      </Card>
      <View style={{ gap: 12 }}>
        {attendees.length === 0 ? (
          <EmptyState title="No attendees yet" body="Be the first to join this quest." />
        ) : (
          attendees.map((person) => (
            <Card key={person.id}>
              <Typography variant="subtitle">{person.name}</Typography>
              <Typography variant="body" color={colors.textSecondary}>
                @{person.username}
              </Typography>
              <Typography variant="body">{person.bio}</Typography>
            </Card>
          ))
        )}
      </View>
    </Screen>
  );
}
