import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing } from "@/constants/theme";
import { triggerSelection } from "@/services/haptics";

interface ChipSelectorProps {
  values: Array<15 | 25 | 45 | 60>;
  selected: Array<15 | 25 | 45 | 60>;
  onToggle: (value: 15 | 25 | 45 | 60) => void;
}

export function ChipSelector({ values, selected, onToggle }: ChipSelectorProps) {
  return (
    <View style={styles.row}>
      {values.map((value) => {
        const isActive = selected.includes(value);
        return (
          <Pressable
            key={value}
            onPress={async () => {
              await triggerSelection();
              onToggle(value);
            }}
            style={({ pressed }) => [styles.chip, isActive && styles.chipActive, pressed && styles.chipPressed]}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>{value}m</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: spacing.sm,
    flexWrap: "wrap"
  },
  chip: {
    backgroundColor: colors.chip,
    borderRadius: radii.round,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md
  },
  chipActive: {
    backgroundColor: colors.primary
  },
  chipPressed: {
    transform: [{ scale: 0.97 }]
  },
  label: {
    color: colors.textPrimary,
    fontWeight: "600"
  },
  labelActive: {
    color: "#FFFFFF"
  }
});
