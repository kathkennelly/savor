import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Card } from "@/components/Card";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import { Typography } from "@/components/Typography";
import { colors, spacing } from "@/constants/theme";
import { useAppState } from "@/state/AppProvider";

export default function LoginScreen() {
  const { signInAsDemoUser } = useAppState();

  return (
    <Screen>
      <View style={styles.hero}>
        <Typography variant="overline" color={colors.accent}>
          SideQuest
        </Typography>
        <Typography variant="display">Turn San Francisco into your playable map.</Typography>
        <Typography variant="body" color={colors.textSecondary}>
          Discover nearby quests, join a party, upload proof, and build a public identity around doing interesting things.
        </Typography>
      </View>

      <Card>
        <Typography variant="subtitle">Demo access</Typography>
        <Typography variant="body" color={colors.textSecondary}>
          This build is wired as a local-first MVP. Continue as the seeded demo user to test feed, quest creation, progression, and badges.
        </Typography>
        <PrimaryButton
          label="Enter SideQuest"
          onPress={() => {
            signInAsDemoUser();
            router.replace("/(onboarding)/welcome");
          }}
        />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: spacing.sm,
    marginBottom: spacing.lg
  }
});
