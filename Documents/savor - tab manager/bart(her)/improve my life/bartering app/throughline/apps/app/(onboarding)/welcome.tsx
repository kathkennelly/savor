import { router } from "expo-router";
import { View } from "react-native";
import { Card } from "@/components/Card";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import { Typography } from "@/components/Typography";
import { colors } from "@/constants/theme";
import { useAppState } from "@/state/AppProvider";

export default function WelcomeScreen() {
  const { finishWelcome } = useAppState();

  return (
    <Screen>
      <Card>
        <Typography variant="overline" color={colors.accent}>
          Welcome
        </Typography>
        <Typography variant="display">Momentum beats inspiration.</Typography>
        <Typography variant="body" color={colors.textSecondary}>
          SideQuest reframes city discovery as quests you can actually do tonight. Pick your interests and social style, then the feed will bias toward momentum over endless browsing.
        </Typography>
        <PrimaryButton
          label="Set My Interests"
          onPress={() => {
            finishWelcome();
            router.replace("/(onboarding)/interests");
          }}
        />
      </Card>
      <View style={{ gap: 12 }}>
        {[
          "Find something interesting nearby",
          "Join solo or with friends",
          "Complete the quest and upload proof",
          "Earn XP, streaks, and identity-defining badges"
        ].map((item) => (
          <Card key={item}>
            <Typography variant="body">{item}</Typography>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
