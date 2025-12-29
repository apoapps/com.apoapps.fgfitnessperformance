import { View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
} from "react-native-reanimated";
import { useEffect } from "react";

interface SkeletonProps {
  variant?: "text" | "card" | "avatar" | "list-item";
  className?: string;
}

export function Skeleton({ variant = "text", className = "" }: SkeletonProps) {
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.7, { duration: 800 }),
        withTiming(0.3, { duration: 800 })
      ),
      -1,
      false
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const variantStyles = {
    text: "h-4 w-3/4 rounded-sm",
    card: "h-32 w-full rounded-[1rem]",
    avatar: "h-12 w-12 rounded-full",
    "list-item": "h-20 w-full rounded-[1rem]",
  };

  return (
    <Animated.View
      style={animatedStyle}
      className={`
        bg-surface-highlight
        ${variantStyles[variant]}
        ${className}
      `}
    />
  );
}

export function SkeletonGroup({ count = 3 }: { count?: number }) {
  return (
    <View className="gap-3">
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} variant="list-item" />
      ))}
    </View>
  );
}
