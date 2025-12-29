import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { Play, Clock, Flame } from "lucide-react-native";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { useActiveWorkout } from "@/hooks/useWorkout";
import Animated, { FadeInUp } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

export function TodaysFocus() {
  const router = useRouter();
  const { data: workout, isLoading } = useActiveWorkout();

  if (isLoading) {
    return <Skeleton variant="card" className="h-40" />;
  }

  if (!workout) {
    return (
      <Animated.View entering={FadeInUp.delay(100).duration(400)}>
        <Card className="items-center py-8">
          <Flame size={40} color="#a1a1aa" />
          <Text className="text-text-muted text-base font-sans mt-3">
            No active workout
          </Text>
          <Text className="text-text-muted text-sm font-sans mt-1">
            Check Training tab for available workouts
          </Text>
        </Card>
      </Animated.View>
    );
  }

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push(`/workout/${workout.id}`);
  };

  return (
    <Animated.View entering={FadeInUp.delay(100).duration(400)}>
      <Pressable onPress={handlePress}>
        <Card className="overflow-hidden">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-primary text-xs font-sans uppercase tracking-wider">
              Today's Focus
            </Text>
            <View className="bg-neon-yellow/20 px-2 py-1 rounded-full">
              <Text className="text-neon-yellow text-xs font-sans-semibold">
                Active
              </Text>
            </View>
          </View>

          <Text className="text-text-main text-xl font-display-bold mb-3">
            {workout.workout_template?.title ?? "Workout"}
          </Text>

          <View className="flex-row items-center gap-4 mb-4">
            <View className="flex-row items-center gap-1">
              <Clock size={14} color="#a1a1aa" />
              <Text className="text-text-muted text-sm font-sans">
                {workout.workout_template?.duration_weeks ?? 0} weeks
              </Text>
            </View>
          </View>

          <View className="flex-row items-center justify-between">
            <Text className="text-text-muted text-sm font-sans">
              {workout.workout_template?.description?.slice(0, 50)}...
            </Text>
            <View className="bg-primary rounded-full p-3">
              <Play size={20} color="#000" fill="#000" />
            </View>
          </View>
        </Card>
      </Pressable>
    </Animated.View>
  );
}
