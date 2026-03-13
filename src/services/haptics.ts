import * as Haptics from "expo-haptics";

/**
 * Haptics are best-effort only.
 * The wrappers prevent UI flows from crashing if the device does not support haptics.
 */
export async function triggerImpact(): Promise<void> {
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  } catch {
    // No-op by design.
  }
}

export async function triggerSelection(): Promise<void> {
  try {
    await Haptics.selectionAsync();
  } catch {
    // No-op by design.
  }
}

export async function triggerSuccess(): Promise<void> {
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch {
    // No-op by design.
  }
}
