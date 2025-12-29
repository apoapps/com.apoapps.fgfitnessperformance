import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNutritionPlans } from "@/hooks/useWorkout";
import { NutritionPlanCard } from "@/components/features/nutrition/NutritionPlanCard";
import { Skeleton, SkeletonGroup } from "@/components/ui/Skeleton";
import * as WebBrowser from "expo-web-browser";
import { Apple } from "lucide-react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

export default function NutritionScreen() {
  const { data: plans, isLoading } = useNutritionPlans();

  const handleDownload = async (url: string) => {
    try {
      await WebBrowser.openBrowserAsync(url);
    } catch (err) {
      console.error("Error opening plan:", err);
    }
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
          <View className="flex-row items-center gap-2 mb-2">
            <Apple size={24} color="#ffd801" />
            <Text className="text-text-main text-2xl font-display-bold">
              Nutrition Plans
            </Text>
          </View>
          <Text className="text-text-muted text-sm font-sans">
            Your personalized meal plans
          </Text>
        </Animated.View>

        <View className="px-4 gap-3">
          {isLoading ? (
            <SkeletonGroup>
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} variant="card" />
              ))}
            </SkeletonGroup>
          ) : plans && plans.length > 0 ? (
            plans.map((plan) => (
              <NutritionPlanCard
                key={plan.id}
                plan={plan}
                onDownload={handleDownload}
              />
            ))
          ) : (
            <View className="items-center justify-center py-12">
              <Apple size={48} color="#a1a1aa" strokeWidth={1} />
              <Text className="text-text-muted font-sans text-center mt-3">
                No nutrition plans yet
              </Text>
              <Text className="text-text-muted font-sans text-sm text-center mt-1">
                Contact your trainer to get a personalized meal plan
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
