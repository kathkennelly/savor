export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      user_preferences: {
        Row: {
          id: string;
          preferred_durations: number[];
          onboarding_complete: boolean;
          location_permission_granted: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          preferred_durations?: number[];
          onboarding_complete?: boolean;
          location_permission_granted?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          preferred_durations?: number[];
          onboarding_complete?: boolean;
          location_permission_granted?: boolean;
          updated_at?: string;
        };
      };
      completed_adventures: {
        Row: {
          id: string;
          user_id: string;
          suggested_adventure_id: string;
          template_id: string;
          title: string;
          reflection: string;
          mood: string | null;
          completed_at: string;
          minutes_outside: number;
          location_label: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          suggested_adventure_id: string;
          template_id: string;
          title: string;
          reflection: string;
          mood?: string | null;
          completed_at: string;
          minutes_outside: number;
          location_label: string;
          created_at?: string;
        };
        Update: {
          reflection?: string;
          mood?: string | null;
          minutes_outside?: number;
          location_label?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
