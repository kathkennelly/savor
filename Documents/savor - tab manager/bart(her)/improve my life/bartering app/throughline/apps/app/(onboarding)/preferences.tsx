import { useState } from "react";
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { Card } from "@/components/Card";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import { Typography } from "@/components/Typography";
import { colors, radii, spacing } from "@/constants/theme";
import { useAppState } from "@/state/AppProvider";
import type { SocialPreference } from "@/types/models";

const options: Array<{ id: SocialPreference; title: string; body: string }> = [
  {
    id: "solo-friendly",
    title: "Solo-friendly",
    body: "Bias toward quests that still feel satisfying if no one else joins."
  },
  {
    id: "small-group",
    title: "Small group",
    body: "Prefer lower-pressure plans with a few people and a clean exit."
  },
  {
    id: "open-to-meeting-people",
    title: "Meet new people",
    body: "Rank public quests with stronger social proof and momentum."
  }
];

export default function PreferencesScreen() {
  const { currentUser, saveSocialPreference } = useAppState();
  const [selected, setSelected] = useState<SocialPreference>(currentUser.socialPreference);

  return (
    <Screen>
      <Card>
        <Typography variant="display">How social should SideQuest feel?</Typography>
        <Typography variant="body" color={colors.textSecondary}>
          You can change this later, but it helps the feed decide whether to push more intimate or more social quests.
        </Typography>
        <View style={styles.stack}>
          {options.map((option) => {
            const active = option.id === selected;
            return (
              <Pressable key={option.id} onPress={() => setSelected(option.id)} style={[styles.option, active && styles.optionActive]}>
                <Typography variant="subtitle" style={active && styles.optionActiveText}>
                  {option.title}
                </Typography>
                <Typography variant="body" color={active ? "#FFFFFF" : colors.textSecondary}>
                  {option.body}
                </Typography>
              </Pressable>
            );
          })}
        </View>
        <PrimaryButton
          label="Continue"
          onPress={() => {
            saveSocialPreference(selected);
            router.replace("/(onboarding)/profile-setup");
          }}
        />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: spacing.sm
  },
  option: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    padding: spacing.md,
    gap: spacing.xs,
    backgroundColor: colors.card
  },
  optionActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent
  },
  optionActiveText: {
    color: "#FFFFFF"
  }
});
