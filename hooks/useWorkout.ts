import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuthContext } from "@/lib/AuthContext";
import type { Tables } from "@/types/database.types";

type WorkoutAssignment = Tables<"workout_assignments"> & {
  workout_template: Tables<"workout_templates">;
};

type WorkoutDetail = Tables<"workout_assignments"> & {
  workout_template: Tables<"workout_templates">;
  exercises: Array<
    Tables<"exercise_assignments"> & {
      exercise: Tables<"exercise_catalog">;
    }
  >;
};

export function useWorkouts() {
  const { user } = useAuthContext();

  return useQuery({
    queryKey: ["workouts", user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("workout_assignments")
        .select(
          `
          *,
          workout_template:workout_templates(*)
        `
        )
        .eq("user_id", user!.id)
        .order("start_date", { ascending: false });

      if (error) throw error;
      return data as WorkoutAssignment[];
    },
    enabled: !!user,
  });
}

export function useActiveWorkout() {
  const { user } = useAuthContext();

  return useQuery({
    queryKey: ["active-workout", user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("workout_assignments")
        .select(
          `
          *,
          workout_template:workout_templates(*)
        `
        )
        .eq("user_id", user!.id)
        .eq("is_active", true)
        .maybeSingle();

      if (error) throw error;
      return data as WorkoutAssignment | null;
    },
    enabled: !!user,
  });
}

export function useWorkoutDetail(workoutId: string) {
  const { user } = useAuthContext();

  return useQuery({
    queryKey: ["workout", workoutId],
    queryFn: async () => {
      const { data: workout, error: workoutError } = await supabase
        .from("workout_assignments")
        .select(
          `
          *,
          workout_template:workout_templates(*)
        `
        )
        .eq("id", workoutId)
        .single();

      if (workoutError) throw workoutError;

      const { data: exercises, error: exercisesError } = await supabase
        .from("exercise_assignments")
        .select(
          `
          *,
          exercise:exercise_catalog(*)
        `
        )
        .eq("workout_assignment_id", workoutId)
        .order("created_at", { ascending: true });

      if (exercisesError) throw exercisesError;

      const result: WorkoutDetail = {
        ...(workout as Tables<"workout_assignments"> & {
          workout_template: Tables<"workout_templates">;
        }),
        exercises: (exercises ?? []) as Array<
          Tables<"exercise_assignments"> & {
            exercise: Tables<"exercise_catalog">;
          }
        >,
      };
      return result;
    },
    enabled: !!workoutId && !!user,
  });
}

export function useWorkoutStats() {
  const { user } = useAuthContext();

  return useQuery({
    queryKey: ["workout-stats", user?.id],
    queryFn: async () => {
      const { count: totalWorkouts, error: countError } = await supabase
        .from("workout_assignments")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user!.id);

      if (countError) throw countError;

      const { count: completedWorkouts, error: completedError } = await supabase
        .from("workout_assignments")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user!.id)
        .eq("is_active", false);

      if (completedError) throw completedError;

      return {
        totalWorkouts: totalWorkouts ?? 0,
        completedWorkouts: completedWorkouts ?? 0,
      };
    },
    enabled: !!user,
  });
}

export function useTodayWorkout() {
  const { user } = useAuthContext();

  return useQuery({
    queryKey: ["today-workout", user?.id],
    queryFn: async () => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const { data, error } = await supabase
        .from("workout_assignments")
        .select(
          `
          *,
          workout_template:workout_templates(*)
        `
        )
        .eq("user_id", user!.id)
        .gte("start_date", today.toISOString())
        .lt("start_date", tomorrow.toISOString())
        .maybeSingle();

      if (error) throw error;
      return data as WorkoutAssignment | null;
    },
    enabled: !!user,
  });
}

export function useNutritionPlans() {
  const { user } = useAuthContext();

  return useQuery({
    queryKey: ["nutrition-plans", user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("nutritional_plans")
        .select("*")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as Tables<"nutritional_plans">[];
    },
    enabled: !!user,
  });
}
