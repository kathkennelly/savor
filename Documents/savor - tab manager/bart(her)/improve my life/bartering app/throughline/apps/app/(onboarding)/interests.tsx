import { useState } from "react";
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { Card } from "@/components/Card";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import { Typography } from "@/components/Typography";
import { colors, radii, spacing } from "@/constants/theme";
import { useAppState } from "@/state/AppProvider";
import type { QuestCategory } from "@/types/models";

const categories: QuestCategory[] = ["Creative", "Social", "Adventure", "Intellectual", "Wellness", "Whimsy"];

export default function InterestsScreen() {
  const { currentUser, saveInterests } = useAppState();
  const [selected, setSelected] = useState<QuestCategory[]>(currentUser.interests);

  const toggle = (value: QuestCategory) => {
    setSelected((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  };

  return (
    <Screen>
      <Card>
        <Typography variant="display">What kind of quests pull you out the door?</Typography>
        <Typography variant="body" color={colors.textSecondary}>
          Choose at least three. The feed ranking uses these signals first.
        </Typography>
        <View style={styles.wrap}>
          {categories.map((category) => {
            const active = selected.includes(category);
            return (
              <Pressable
                key={category}
                onPress={() => toggle(category)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Typography style={[styles.chipLabel, active && styles.chipLabelActive]}>{category}</Typography>
              </Pressable>
            );
          })}
        </View>
        <PrimaryButton
          label="Continue"
          disabled={selected.length < 3}
          onPress={() => {
            saveInterests(selected);
            router.replace("/(onboarding)/preferences");
          }}
        />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.round,
    backgroundColor: colors.chip
  },
  chipActive: {
    backgroundColor: colors.primary
  },
  chipLabel: {
    fontWeight: "600"
  },
  chipLabelActive: {
    color: "#FFFFFF"
  }
});
