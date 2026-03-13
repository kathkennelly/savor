import { Redirect } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { Screen } from "@/components/Screen";
import { colors } from "@/constants/theme";
import { useAppState } from "@/state/AppProvider";

export default function IndexScreen() {
  const { initialized, state } = useAppState();

  if (!initialized) {
    return (
      <Screen scroll={false}>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <ActivityIndicator color={colors.primary} size="large" />
        </View>
      </Screen>
    );
  }

  if (!state.session.authenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  if (!state.onboarding.completed) {
    if (!state.onboarding.welcomeSeen) return <Redirect href="/(onboarding)/welcome" />;
    if (!state.onboarding.interestsSelected) return <Redirect href="/(onboarding)/interests" />;
    if (!state.onboarding.preferencesSelected) return <Redirect href="/(onboarding)/preferences" />;
    return <Redirect href="/(onboarding)/profile-setup" />;
  }

  return <Redirect href="/(tabs)/home" />;
}
