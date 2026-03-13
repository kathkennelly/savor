import { Pressable, StyleSheet, Text } from "react-native";
import { colors, radii, spacing } from "@/constants/theme";
import { triggerImpact, triggerSelection } from "@/services/haptics";

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: "solid" | "outline";
  haptic?: "impact" | "selection" | "none";
}

export function PrimaryButton({
  label,
  onPress,
  disabled = false,
  variant = "solid",
  haptic = "impact"
}: PrimaryButtonProps) {
  const outlined = variant === "outline";

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={async () => {
        if (haptic === "impact") {
          await triggerImpact();
        } else if (haptic === "selection") {
          await triggerSelection();
        }
        onPress();
      }}
      style={({ pressed }) => [
        styles.button,
        outlined ? styles.outline : styles.solid,
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled
      ]}
    >
      <Text style={[styles.label, outlined && styles.outlineLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: radii.round,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
    justifyContent: "center"
  },
  solid: {
    backgroundColor: colors.primary
  },
  outline: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }]
  },
  disabled: {
    opacity: 0.45
  },
  label: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600"
  },
  outlineLabel: {
    color: colors.textPrimary
  }
});
