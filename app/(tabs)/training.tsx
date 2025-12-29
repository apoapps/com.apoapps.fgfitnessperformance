import { View, Text, ScrollView, RefreshControl } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Calendar } from "lucide-react-native";
import { WorkoutCard } from "@/components/features/workout/WorkoutCard";
import { Skeleton } from "@/components/ui/Skeleton";
import { useTodayWorkout } from "@/hooks/useWorkout";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useState } from "react";

export default function TrainingScreen() {
  const { data: workout, isLoading, refetch } = useTodayWorkout();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Animated.View
          entering={FadeInDown.duration(400)}
          className="px-4 py-6"
        >
          <View className="flex-row items-center gap-2 mb-1">
            <Calendar size={24} color="#00f3ff" />
            <Text className="text-text-main text-2xl font-display-bold">
              Today's Workout
            </Text>
          </View>
          <Text className="text-text-muted text-sm font-sans">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
            })}
          </Text>
        </Animated.View>

        <View className="px-4 gap-3">
          {isLoading ? (
            <Skeleton variant="card" />
          ) : workout ? (
            <WorkoutCard workout={workout} />
          ) : (
            <View className="items-center justify-center py-12">
              <Calendar size={48} color="#a1a1aa" strokeWidth={1} />
              <Text className="text-text-muted font-sans text-center mt-3">
                Rest day
              </Text>
              <Text className="text-text-muted font-sans text-sm text-center mt-1">
                No workout scheduled for today
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
