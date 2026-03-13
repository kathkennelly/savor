import { useState } from "react";
import { router } from "expo-router";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { Card } from "@/components/Card";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import { Typography } from "@/components/Typography";
import { colors, radii, spacing } from "@/constants/theme";
import { useAppState } from "@/state/AppProvider";
import type { QuestCategory } from "@/types/models";

const categories: QuestCategory[] = ["Creative", "Social", "Adventure", "Intellectual", "Wellness", "Whimsy"];

export default function CreateScreen() {
  const { createQuest } = useAppState();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<QuestCategory>("Creative");
  const [locationName, setLocationName] = useState("");
  const [locationAddress, setLocationAddress] = useState("");
  const [startTime, setStartTime] = useState("2026-03-14T19:00:00.000Z");
  const [endTime, setEndTime] = useState("2026-03-14T21:00:00.000Z");
  const [vibes, setVibes] = useState("cozy, curious");

  return (
    <Screen>
      <Card>
        <Typography variant="display">Host a quest</Typography>
        <Typography variant="body" color={colors.textSecondary}>
          Keep it concise, specific, and easy to say yes to. The MVP stores this locally but follows the Supabase quest model.
        </Typography>
        <TextInput placeholder="Quest title" value={title} onChangeText={setTitle} style={styles.input} />
        <TextInput
          placeholder="What will happen?"
          value={description}
          onChangeText={setDescription}
          multiline
          style={[styles.input, styles.bodyInput]}
        />
        <View style={styles.wrap}>
          {categories.map((item) => {
            const active = item === category;
            return (
              <Pressable key={item} onPress={() => setCategory(item)} style={[styles.chip, active && styles.chipActive]}>
                <Typography style={[styles.chipText, active && styles.chipTextActive]}>{item}</Typography>
              </Pressable>
            );
          })}
        </View>
        <TextInput placeholder="Location name" value={locationName} onChangeText={setLocationName} style={styles.input} />
        <TextInput placeholder="Address" value={locationAddress} onChangeText={setLocationAddress} style={styles.input} />
        <TextInput placeholder="Start time ISO" value={startTime} onChangeText={setStartTime} style={styles.input} />
        <TextInput placeholder="End time ISO" value={endTime} onChangeText={setEndTime} style={styles.input} />
        <TextInput placeholder="Vibes comma-separated" value={vibes} onChangeText={setVibes} style={styles.input} />
        <PrimaryButton
          label="Publish quest"
          disabled={!title.trim() || !description.trim() || !locationName.trim()}
          onPress={() => {
            const questId = createQuest({
              title: title.trim(),
              description: description.trim(),
              category,
              vibeTags: vibes
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean),
              locationName: locationName.trim(),
              locationAddress: locationAddress.trim(),
              startTime,
              endTime,
              maxAttendees: 8
            });
            router.replace(`/quest/${questId}`);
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
    minHeight: 110,
    textAlignVertical: "top"
  },
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm
  },
  chip: {
    backgroundColor: colors.chip,
    borderRadius: radii.round,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  chipActive: {
    backgroundColor: colors.primary
  },
  chipText: {
    fontWeight: "600"
  },
  chipTextActive: {
    color: "#FFFFFF"
  }
});
