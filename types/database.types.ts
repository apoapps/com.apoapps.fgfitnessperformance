export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          role: "user" | "admin" | "trainer";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: "user" | "admin" | "trainer";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: "user" | "admin" | "trainer";
          created_at?: string;
          updated_at?: string;
        };
      };
      nutritional_plans: {
        Row: {
          id: string;
          user_id: string;
          title: string | null;
          notes: string | null;
          pdf_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title?: string | null;
          notes?: string | null;
          pdf_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string | null;
          notes?: string | null;
          pdf_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      fitness_programs: {
        Row: {
          id: string;
          title: string;
          price: number;
          general_description: string | null;
          features: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          price: number;
          general_description?: string | null;
          features?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          price?: number;
          general_description?: string | null;
          features?: Json;
          created_at?: string;
          updated_at?: string;
        };
      };
      subscriptions: {
        Row: {
          id: string;
          user_id: string;
          fitness_program_id: string;
          status: "active" | "expired" | "pending";
          subscribed_at: string;
          expires_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          fitness_program_id: string;
          status?: "active" | "expired" | "pending";
          subscribed_at?: string;
          expires_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          fitness_program_id?: string;
          status?: "active" | "expired" | "pending";
          subscribed_at?: string;
          expires_at?: string | null;
          created_at?: string;
        };
      };
      workout_templates: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          duration_weeks: number;
          hero_image_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          duration_weeks?: number;
          hero_image_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string | null;
          duration_weeks?: number;
          hero_image_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      workout_assignments: {
        Row: {
          id: string;
          user_id: string;
          workout_template_id: string;
          is_active: boolean;
          start_date: string | null;
          end_date: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          workout_template_id: string;
          is_active?: boolean;
          start_date?: string | null;
          end_date?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          workout_template_id?: string;
          is_active?: boolean;
          start_date?: string | null;
          end_date?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      exercise_catalog: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          muscle_group: string;
          equipment: string | null;
          difficulty: string | null;
          demo_video_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          muscle_group: string;
          equipment?: string | null;
          difficulty?: string | null;
          demo_video_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string | null;
          muscle_group?: string;
          equipment?: string | null;
          difficulty?: string | null;
          demo_video_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      exercise_assignments: {
        Row: {
          id: string;
          user_id: string;
          exercise_id: string;
          workout_assignment_id: string | null;
          sets: number;
          reps: string;
          rest_seconds: number;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          exercise_id: string;
          workout_assignment_id?: string | null;
          sets?: number;
          reps?: string;
          rest_seconds?: number;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          exercise_id?: string;
          workout_assignment_id?: string | null;
          sets?: number;
          reps?: string;
          rest_seconds?: number;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: {};
    Functions: {};
    Enums: {};
  };
};

export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];
export type InsertTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];
export type UpdateTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];
