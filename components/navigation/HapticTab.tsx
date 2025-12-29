import { Pressable, type PressableProps, type GestureResponderEvent } from "react-native";
import * as Haptics from "expo-haptics";

type HapticTabProps = PressableProps & {
  children?: React.ReactNode;
};

export function HapticTab({ onPressIn, children, ...props }: HapticTabProps) {
  const handlePressIn = (e: GestureResponderEvent) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (typeof onPressIn === "function") {
      onPressIn(e);
    }
  };

  return (
    <Pressable onPressIn={handlePressIn} {...props}>
      {children}
    </Pressable>
  );
}
