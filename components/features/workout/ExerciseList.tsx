import { View, Text } from "react-native";
import { FlashList } from "@shopify/flash-list";
import { Skeleton, SkeletonGroup } from "@/components/ui/Skeleton";
import type { Tables } from "@/types/database.types";

type ExerciseWithDetails = Tables<"exercise_assignments"> & {
  exercise: Tables<"exercise_catalog">;
};

interface ExerciseListProps {
  exercises: ExerciseWithDetails[];
  isLoading?: boolean;
}

function ExerciseItem({
  item,
  index,
}: {
  item: ExerciseWithDetails;
  index: number;
}) {
  return (
    <View className="flex-row items-center bg-surface rounded-[1rem] p-4 mb-3">
      <View className="w-10 h-10 bg-surface-highlight rounded-full items-center justify-center mr-4">
        <Text className="text-primary font-display-bold text-lg">
          {index + 1}
        </Text>
      </View>

      <View className="flex-1">
        <Text className="text-text-main font-sans-semibold text-base">
          {item.exercise?.title ?? "Exercise"}
        </Text>
        <View className="flex-row items-center gap-2 mt-1">
          <Text className="text-text-muted text-sm font-sans">
            {item.sets} sets × {item.reps}
          </Text>
          {item.exercise?.muscle_group && (
            <>
              <Text className="text-text-muted">•</Text>
              <Text className="text-neon-cyan text-sm font-sans">
                {item.exercise.muscle_group}
              </Text>
            </>
          )}
        </View>
      </View>

      <View className="items-end">
        <Text className="text-text-muted text-sm font-sans">
          {item.rest_seconds}s rest
        </Text>
      </View>
    </View>
  );
}

export function ExerciseList({ exercises, isLoading }: ExerciseListProps) {
  if (isLoading) {
    return <SkeletonGroup count={4} />;
  }

  if (exercises.length === 0) {
    return (
      <View className="items-center py-8">
        <Text className="text-text-muted font-sans">
          No exercises assigned yet
        </Text>
      </View>
    );
  }

  return (
    <FlashList
      data={exercises}
      renderItem={({ item, index }) => (
        <ExerciseItem item={item} index={index} />
      )}
      scrollEnabled={false}
    />
  );
}
