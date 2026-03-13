import { createClient } from "@supabase/supabase-js";
import Constants from "expo-constants";
import type { Database } from "@/lib/database.types";

const supabaseUrl = Constants.expoConfig?.extra?.supabaseUrl as string | undefined;
const supabaseAnonKey = Constants.expoConfig?.extra?.supabaseAnonKey as string | undefined;

/**
 * Supabase stays optional during Phase 1. App uses local persistence when env is absent.
 */
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient<Database>(supabaseUrl, supabaseAnonKey)
    : null;
