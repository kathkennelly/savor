import { useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet, TextInput } from "react-native";
import { Card } from "@/components/Card";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import { Typography } from "@/components/Typography";
import { colors, radii, spacing } from "@/constants/theme";
import { useAppState } from "@/state/AppProvider";

export default function QuestCompleteScreen() {
  const { questId } = useLocalSearchParams<{ questId: string }>();
  const { getQuestById, completeQuest } = useAppState();
  const quest = typeof questId === "string" ? getQuestById(questId) : undefined;
  const [caption, setCaption] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");

  if (!quest) {
    return (
      <Screen>
        <Card>
          <Typography variant="title">Nothing to complete</Typography>
          <PrimaryButton label="Back to feed" onPress={() => router.replace("/(tabs)/home")} />
        </Card>
      </Screen>
    );
  }

  return (
    <Screen>
      <Card>
        <Typography variant="display">Submit quest proof</Typography>
        <Typography variant="body" color={colors.textSecondary}>
          Uploads are mocked in this build, but the flow mirrors the `quest_proof` table in the Supabase handoff.
        </Typography>
        <Typography variant="subtitle">{quest.title}</Typography>
        <TextInput
          placeholder="Proof photo URL or note"
          value={photoUrl}
          onChangeText={setPhotoUrl}
          style={styles.input}
        />
        <TextInput
          placeholder="What happened?"
          value={caption}
          onChangeText={setCaption}
          multiline
          style={[styles.input, styles.bodyInput]}
        />
        <PrimaryButton
          label="Earn XP"
          disabled={!caption.trim()}
          onPress={() => {
            completeQuest({
              questId: quest.id,
              caption: caption.trim(),
              photoUrl: photoUrl.trim()
            });
            router.replace("/(tabs)/profile");
          }}
        />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.chip,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radii.md,
    padding: spacing.md,
    color: colors.textPrimary
  },
  bodyInput: {
    minHeight: 120,
    textAlignVertical: "top"
  }
});
