import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { Clock, Calendar, ChevronRight } from "lucide-react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import type { Tables } from "@/types/database.types";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface WorkoutCardProps {
  workout: Tables<"workout_assignments"> & {
    workout_template: Tables<"workout_templates">;
  };
}

export function WorkoutCard({ workout }: WorkoutCardProps) {
  const router = useRouter();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handlePress = () => {
    router.push(`/workout/${workout.id}`);
  };

  const formatDate = (date: string | null) => {
    if (!date) return "Not scheduled";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <AnimatedPressable
      style={animatedStyle}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      className="bg-surface rounded-[1rem] p-4 mb-3"
    >
      <View className="flex-row items-start justify-between">
        <View className="flex-1">
          <View className="flex-row items-center gap-2 mb-2">
            {workout.is_active ? (
              <View className="bg-neon-yellow/20 px-2 py-0.5 rounded-full">
                <Text className="text-neon-yellow text-xs font-sans-semibold">
                  Active
                </Text>
              </View>
            ) : (
              <View className="bg-surface-highlight px-2 py-0.5 rounded-full">
                <Text className="text-text-muted text-xs font-sans">
                  Completed
                </Text>
              </View>
            )}
          </View>

          <Text className="text-text-main text-lg font-display-bold mb-2">
            {workout.workout_template?.title ?? "Workout"}
          </Text>

          <View className="flex-row items-center gap-4">
            <View className="flex-row items-center gap-1">
              <Clock size={14} color="#a1a1aa" />
              <Text className="text-text-muted text-sm font-sans">
                {workout.workout_template?.duration_weeks ?? 0} weeks
              </Text>
            </View>
            <View className="flex-row items-center gap-1">
              <Calendar size={14} color="#a1a1aa" />
              <Text className="text-text-muted text-sm font-sans">
                {formatDate(workout.start_date)}
              </Text>
            </View>
          </View>
        </View>

        <ChevronRight size={20} color="#a1a1aa" />
      </View>
    </AnimatedPressable>
  );
}
