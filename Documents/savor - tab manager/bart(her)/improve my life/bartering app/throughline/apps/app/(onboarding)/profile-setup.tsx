import { useState } from "react";
import { router } from "expo-router";
import { StyleSheet, TextInput } from "react-native";
import { Card } from "@/components/Card";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import { Typography } from "@/components/Typography";
import { colors, radii, spacing } from "@/constants/theme";
import { useAppState } from "@/state/AppProvider";

export default function ProfileSetupScreen() {
  const { currentUser, saveProfileSetup } = useAppState();
  const [name, setName] = useState(currentUser.name);
  const [username, setUsername] = useState(currentUser.username);
  const [bio, setBio] = useState(currentUser.bio);

  return (
    <Screen>
      <Card>
        <Typography variant="display">Set up your explorer card.</Typography>
        <Typography variant="body" color={colors.textSecondary}>
          This is enough for the MVP: identity, vibe, and a name people can recognize on quest rosters.
        </Typography>
        <TextInput placeholder="Name" value={name} onChangeText={setName} style={styles.input} />
        <TextInput placeholder="Username" value={username} onChangeText={setUsername} autoCapitalize="none" style={styles.input} />
        <TextInput
          placeholder="Bio"
          value={bio}
          onChangeText={setBio}
          multiline
          style={[styles.input, styles.bio]}
        />
        <PrimaryButton
          label="Launch SideQuest"
          disabled={!name.trim() || !username.trim()}
          onPress={() => {
            saveProfileSetup({ name: name.trim(), username: username.trim(), bio: bio.trim() });
            router.replace("/(tabs)/home");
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
  bio: {
    minHeight: 120,
    textAlignVertical: "top"
  }
});
