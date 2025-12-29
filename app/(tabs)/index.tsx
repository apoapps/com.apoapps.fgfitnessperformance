import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Flame, Trophy, Target, TrendingUp, Calendar } from "lucide-react-native";
import { MetricsCard } from "@/components/features/dashboard/MetricsCard";
import { useAuthContext } from "@/lib/AuthContext";
import { useWorkoutStats, useTodayWorkout } from "@/hooks/useWorkout";
import Animated, { FadeInDown } from "react-native-reanimated";
import { WorkoutCard } from "@/components/features/workout/WorkoutCard";
import { Skeleton } from "@/components/ui/Skeleton";

export default function HomeScreen() {
  const { user } = useAuthContext();
  const { data: stats, isLoading } = useWorkoutStats();
  const { data: todayWorkout, isLoading: workoutLoading } = useTodayWorkout();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          entering={FadeInDown.duration(400)}
          className="px-4 py-6"
        >
          <Text className="text-text-muted text-sm font-sans">
            {getGreeting()}
          </Text>
          <Text className="text-text-main text-2xl font-display-bold mt-1">
            Ready to train?
          </Text>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(50).duration(400)}
          className="flex-row gap-3 px-4 mb-6"
        >
          <MetricsCard
            title="Workouts"
            value={stats?.totalWorkouts ?? 0}
            icon={<Trophy size={18} color="#ffd801" />}
            color="primary"
            isLoading={isLoading}
          />
          <MetricsCard
            title="Completed"
            value={stats?.completedWorkouts ?? 0}
            icon={<Target size={18} color="#00f3ff" />}
            color="neon-cyan"
            isLoading={isLoading}
          />
        </Animated.View>

        <View className="px-4">
          <Text className="text-text-main text-lg font-display-bold mb-4 flex-row items-center">
            Today's Workout
          </Text>
          {workoutLoading ? (
            <Skeleton variant="card" />
          ) : todayWorkout ? (
            <WorkoutCard workout={todayWorkout} />
          ) : (
            <View className="items-center justify-center py-8 bg-surface rounded-[1rem]">
              <Calendar size={40} color="#a1a1aa" />
              <Text className="text-text-muted font-sans text-center mt-3">
                Rest day
              </Text>
              <Text className="text-text-muted font-sans text-sm text-center mt-1">
                No workout scheduled
              </Text>
            </View>
          )}
        </View>

        <View className="px-4 mt-8">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-text-main text-lg font-display-bold">
              Quick Stats
            </Text>
            <TrendingUp size={20} color="#a1a1aa" />
          </View>

          <View className="bg-surface rounded-[1rem] p-4">
            <View className="flex-row items-center justify-between py-3 border-b border-border-void">
              <Text className="text-text-muted font-sans">Active Programs</Text>
              <Text className="text-text-main font-sans-semibold">
                {stats?.totalWorkouts ? 1 : 0}
              </Text>
            </View>
            <View className="flex-row items-center justify-between py-3 border-b border-border-void">
              <Text className="text-text-muted font-sans">
                Completion Rate
              </Text>
              <Text className="text-neon-cyan font-sans-semibold">
                {stats?.totalWorkouts
                  ? Math.round(
                      ((stats.completedWorkouts ?? 0) / stats.totalWorkouts) *
                        100
                    )
                  : 0}
                %
              </Text>
            </View>
            <View className="flex-row items-center justify-between py-3">
              <Text className="text-text-muted font-sans">Member Since</Text>
              <Text className="text-text-main font-sans-semibold">
                {user?.created_at
                  ? new Date(user.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      year: "numeric",
                    })
                  : "N/A"}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
