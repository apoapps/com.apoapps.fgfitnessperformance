import { View, Text } from "react-native";
import { Skeleton } from "@/components/ui/Skeleton";
import Animated, { FadeIn } from "react-native-reanimated";

interface MetricsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color?: "primary" | "neon-cyan" | "neon-yellow";
  isLoading?: boolean;
}

export function MetricsCard({
  title,
  value,
  icon,
  color = "primary",
  isLoading,
}: MetricsCardProps) {
  if (isLoading) {
    return <Skeleton variant="card" className="h-24 flex-1" />;
  }

  const colorStyles = {
    primary: "text-primary",
    "neon-cyan": "text-neon-cyan",
    "neon-yellow": "text-neon-yellow",
  };

  return (
    <Animated.View
      entering={FadeIn.duration(300)}
      className="bg-surface rounded-[1rem] p-4 flex-1"
    >
      <View className="flex-row items-center gap-2 mb-2">
        {icon}
        <Text className="text-text-muted text-sm font-sans">{title}</Text>
      </View>
      <Text className={`text-3xl font-display-bold ${colorStyles[color]}`}>
        {value}
      </Text>
    </Animated.View>
  );
}
