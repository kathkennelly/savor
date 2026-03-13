import { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { Card } from "@/components/Card";
import { Typography } from "@/components/Typography";
import { colors, spacing } from "@/constants/theme";

function SkeletonLine({ width }: { width: `${number}%` }) {
  const pulse = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.4, duration: 800, useNativeDriver: true })
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  return <Animated.View style={[styles.skeletonLine, { width, opacity: pulse }]} />;
}

export function AdventureSkeleton() {
  return (
    <Card>
      <View style={styles.stack}>
        <SkeletonLine width="58%" />
        <SkeletonLine width="90%" />
        <SkeletonLine width="72%" />
        <View style={styles.metaBox}>
          <SkeletonLine width="80%" />
          <SkeletonLine width="74%" />
          <SkeletonLine width="86%" />
        </View>
      </View>
    </Card>
  );
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <Card>
      <View style={styles.stack}>
        <Typography variant="subtitle">{title}</Typography>
        <Typography variant="body" color={colors.textSecondary}>
          {body}
        </Typography>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: spacing.sm
  },
  skeletonLine: {
    height: 14,
    borderRadius: 999,
    backgroundColor: "#DFE8DE"
  },
  metaBox: {
    marginTop: spacing.sm,
    backgroundColor: colors.chip,
    borderRadius: 14,
    padding: spacing.md,
    gap: spacing.sm
  }
});
