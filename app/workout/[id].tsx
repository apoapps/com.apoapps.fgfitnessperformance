import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import { useLocalSearchParams, Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Clock, Calendar } from "lucide-react-native";
import { Button } from "@/components/ui/Button";
import { ExerciseList } from "@/components/features/workout/ExerciseList";
import { Skeleton } from "@/components/ui/Skeleton";
import { useWorkoutDetail } from "@/hooks/useWorkout";
import { useStartWorkout, useCompleteWorkout } from "@/hooks/useWorkoutTracking";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useState } from "react";

export default function WorkoutDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: workout, isLoading } = useWorkoutDetail(id);
  const { mutate: startWorkout, isPending: isStarting } = useStartWorkout();
  const { mutate: completeWorkout, isPending: isCompleting } = useCompleteWorkout();
  const [showCompletionMessage, setShowCompletionMessage] = useState(false);

  const formatDate = (date: string | null) => {
    if (!date) return "Not scheduled";
    return new Date(date).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  };

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-background" edges={["bottom"]}>
        <Stack.Screen options={{ title: "Loading..." }} />
        <View className="px-4 py-6 gap-4">
          <Skeleton variant="text" className="w-1/2 h-8" />
          <Skeleton variant="text" className="w-3/4 h-4" />
          <Skeleton variant="card" className="h-32 mt-4" />
        </View>
      </SafeAreaView>
    );
  }

  if (!workout) {
    return (
      <SafeAreaView className="flex-1 bg-background items-center justify-center">
        <Stack.Screen options={{ title: "Not Found" }} />
        <Text className="text-text-muted font-sans">Workout not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom"]}>
      <Stack.Screen
        options={{
          title: workout.workout_template?.title ?? "Workout",
        }}
      />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          entering={FadeInDown.duration(400)}
          className="px-4 py-6"
        >
          <View className="flex-row items-center gap-2 mb-2">
            {workout.is_active ? (
              <View className="bg-neon-yellow/20 px-3 py-1 rounded-full">
                <Text className="text-neon-yellow text-xs font-sans-semibold">
                  Active
                </Text>
              </View>
            ) : (
              <View className="bg-surface-highlight px-3 py-1 rounded-full">
                <Text className="text-text-muted text-xs font-sans">
                  Completed
                </Text>
              </View>
            )}
          </View>

          <Text className="text-text-main text-3xl font-display-bold mb-2">
            {workout.workout_template?.title}
          </Text>

          {workout.workout_template?.description && (
            <Text className="text-text-muted text-base font-sans mb-4">
              {workout.workout_template.description}
            </Text>
          )}

          <View className="flex-row flex-wrap gap-3 mb-6">
            <View className="flex-row items-center gap-2 bg-surface px-4 py-2 rounded-[2rem]">
              <Clock size={16} color="#00f3ff" />
              <Text className="text-text-main font-sans">
                {workout.workout_template?.duration_weeks ?? 0} weeks
              </Text>
            </View>
            <View className="flex-row items-center gap-2 bg-surface px-4 py-2 rounded-[2rem]">
              <Calendar size={16} color="#ffd801" />
              <Text className="text-text-main font-sans">
                {formatDate(workout.start_date)}
              </Text>
            </View>
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(100).duration(400)}
          className="px-4"
        >
          <Text className="text-text-main text-lg font-display-bold mb-4">
            Exercises ({workout.exercises?.length ?? 0})
          </Text>
          <ExerciseList
            exercises={workout.exercises ?? []}
            isLoading={isLoading}
          />
        </Animated.View>

        {workout.notes && (
          <Animated.View
            entering={FadeInDown.delay(150).duration(400)}
            className="px-4 mt-6"
          >
            <Text className="text-text-main text-lg font-display-bold mb-3">
              Notes
            </Text>
            <View className="bg-surface rounded-[1rem] p-4">
              <Text className="text-text-muted font-sans">{workout.notes}</Text>
            </View>
          </Animated.View>
        )}
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 px-4 pb-6 pt-4 bg-background border-t border-border-void">
        {workout?.is_active ? (
          <Button
            size="lg"
            onPress={() => {
              completeWorkout(id!);
              setShowCompletionMessage(true);
            }}
            disabled={isCompleting}
          >
            {isCompleting ? (
              <ActivityIndicator size="small" color="#000000" />
            ) : (
              "Mark as Completed"
            )}
          </Button>
        ) : (
          <Button
            size="lg"
            onPress={() => startWorkout(id!)}
            disabled={isStarting}
          >
            {isStarting ? (
              <ActivityIndicator size="small" color="#000000" />
            ) : (
              "Start Workout"
            )}
          </Button>
        )}
      </View>
    </SafeAreaView>
  );
}
