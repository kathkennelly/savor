import { StyleSheet, Text } from "react-native";
import type { TextProps, TextStyle } from "react-native";
import { colors } from "@/constants/theme";

export type TypeVariant = "display" | "title" | "subtitle" | "body" | "caption" | "overline";

interface TypographyProps extends TextProps {
  variant?: TypeVariant;
  color?: string;
}

const variantStyles: Record<TypeVariant, TextStyle> = {
  display: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "700"
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "700"
  },
  subtitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "600"
  },
  body: {
    fontSize: 15,
    lineHeight: 23,
    fontWeight: "400"
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "500"
  },
  overline: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.8
  }
};

/**
 * Shared typography primitive keeps hierarchy consistent across screens.
 * This prevents style drift as UI complexity grows.
 */
export function Typography({ variant = "body", color = colors.textPrimary, style, ...rest }: TypographyProps) {
  return <Text {...rest} style={[styles.base, variantStyles[variant], { color }, style]} />;
}

const styles = StyleSheet.create({
  base: {
    color: colors.textPrimary
  }
});
