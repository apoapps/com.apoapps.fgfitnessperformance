import { View, Text, Pressable } from "react-native";
import { Download, FileText } from "lucide-react-native";
import { Card } from "@/components/ui/Card";
import type { Tables } from "@/types/database.types";

interface NutritionPlanCardProps {
  plan: Tables<"nutritional_plans">;
  onDownload?: (url: string) => void;
}

export function NutritionPlanCard({ plan, onDownload }: NutritionPlanCardProps) {
  return (
    <Card variant="elevated" padding="md">
      <View className="flex-row items-start justify-between mb-3">
        <View className="flex-row items-center gap-3 flex-1">
          <View className="w-10 h-10 rounded-lg bg-surface-highlight items-center justify-center">
            <FileText size={20} color="#ffd801" />
          </View>
          <View className="flex-1">
            <Text className="text-text-main font-sans-semibold text-base">
              {plan.title}
            </Text>
          </View>
        </View>
      </View>

      {plan.notes && (
        <Text className="text-text-muted font-sans text-sm mb-3 leading-5">
          {plan.notes}
        </Text>
      )}

      {plan.pdf_url && (
        <Pressable
          onPress={() => onDownload?.(plan.pdf_url!)}
          className="flex-row items-center justify-center gap-2 bg-primary rounded-lg py-2.5"
        >
          <Download size={16} color="#000000" />
          <Text className="text-black font-sans-semibold text-sm">
            View Plan
          </Text>
        </Pressable>
      )}
    </Card>
  );
}
