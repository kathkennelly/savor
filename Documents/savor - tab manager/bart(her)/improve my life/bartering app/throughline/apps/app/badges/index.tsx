import { View } from "react-native";
import { Card } from "@/components/Card";
import { Screen } from "@/components/Screen";
import { Typography } from "@/components/Typography";
import { colors } from "@/constants/theme";
import { useAppState } from "@/state/AppProvider";

export default function BadgesScreen() {
  const { getBadgesForCurrentUser } = useAppState();
  const badges = getBadgesForCurrentUser();

  return (
    <Screen>
      <View style={{ gap: 12 }}>
        {badges.map((badge) => (
          <Card key={badge.id}>
            <Typography variant="subtitle">{badge.name}</Typography>
            <Typography variant="body" color={colors.textSecondary}>
              {badge.description}
            </Typography>
            <Typography variant="caption" color={badge.earnedAt ? colors.success : colors.textSecondary}>
              {badge.earnedAt ? `Earned ${new Date(badge.earnedAt).toLocaleString()}` : "Locked"}
            </Typography>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
