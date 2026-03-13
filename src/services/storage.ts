import AsyncStorage from "@react-native-async-storage/async-storage";
import type { AppState } from "@/types/models";

const APP_STATE_KEY = "sidequest_state_v1";

export async function saveAppState(state: AppState): Promise<void> {
  await AsyncStorage.setItem(APP_STATE_KEY, JSON.stringify(state));
}

export async function loadAppState(): Promise<AppState | null> {
  const raw = await AsyncStorage.getItem(APP_STATE_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as AppState;
  } catch {
    return null;
  }
}
