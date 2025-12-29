import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuthContext } from "@/lib/AuthContext";

export interface ExerciseLog {
  id: string;
  user_id: string;
  exercise_assignment_id: string;
  workout_assignment_id: string;
  sets_completed: number;
  reps_completed: string;
  weight_used: number | null;
  notes: string | null;
  completed_at: string;
  created_at: string;
}

export function useStartWorkout() {
  const { user } = useAuthContext();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (workoutId: string) => {
      const { error } = await supabase
        .from("workout_assignments")
        .update({ is_active: true })
        .eq("id", workoutId)
        .eq("user_id", user!.id);

      if (error) throw error;
      return workoutId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["today-workout"] });
      queryClient.invalidateQueries({ queryKey: ["active-workout"] });
    },
  });
}

export function useCompleteWorkout() {
  const { user } = useAuthContext();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (workoutId: string) => {
      const { error } = await supabase
        .from("workout_assignments")
        .update({ is_active: false })
        .eq("id", workoutId)
        .eq("user_id", user!.id);

      if (error) throw error;
      return workoutId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["today-workout"] });
      queryClient.invalidateQueries({ queryKey: ["active-workout"] });
      queryClient.invalidateQueries({ queryKey: ["workout-stats"] });
    },
  });
}

export function useLogExercise() {
  const { user } = useAuthContext();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      exerciseAssignmentId: string;
      workoutAssignmentId: string;
      setsCompleted: number;
      repsCompleted: string;
      weightUsed?: number;
      notes?: string;
    }) => {
      const { error } = await supabase.from("exercise_logs").insert({
        user_id: user!.id,
        exercise_assignment_id: data.exerciseAssignmentId,
        workout_assignment_id: data.workoutAssignmentId,
        sets_completed: data.setsCompleted,
        reps_completed: data.repsCompleted,
        weight_used: data.weightUsed ?? null,
        notes: data.notes ?? null,
        completed_at: new Date().toISOString(),
      });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["exercise-logs"] });
    },
  });
}

export function useExerciseLogs(workoutAssignmentId: string) {
  const { user } = useAuthContext();

  return useQuery({
    queryKey: ["exercise-logs", workoutAssignmentId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("exercise_logs")
        .select("*")
        .eq("user_id", user!.id)
        .eq("workout_assignment_id", workoutAssignmentId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as ExerciseLog[];
    },
    enabled: !!user && !!workoutAssignmentId,
  });
}
