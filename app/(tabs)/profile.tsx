import { View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  User,
  Settings,
  Bell,
  Shield,
  LogOut,
  ChevronRight,
  Crown,
} from "lucide-react-native";
import { Card } from "@/components/ui/Card";
import { useAuthContext } from "@/lib/AuthContext";
import * as Haptics from "expo-haptics";
import Animated, { FadeInDown } from "react-native-reanimated";

export default function ProfileScreen() {
  const { user, signOut } = useAuthContext();

  const handleSignOut = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    await signOut();
  };

  const menuItems = [
    {
      icon: Settings,
      label: "Settings",
      onPress: () => {},
    },
    {
      icon: Bell,
      label: "Notifications",
      onPress: () => {},
    },
    {
      icon: Shield,
      label: "Privacy & Security",
      onPress: () => {},
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <View className="flex-1 px-4">
        <Animated.View
          entering={FadeInDown.duration(400)}
          className="items-center py-8"
        >
          <View className="w-24 h-24 bg-surface-highlight rounded-full items-center justify-center mb-4">
            <User size={40} color="#ffd801" />
          </View>
          <Text className="text-text-main text-xl font-display-bold">
            {user?.email?.split("@")[0] ?? "User"}
          </Text>
          <Text className="text-text-muted text-sm font-sans mt-1">
            {user?.email}
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(100).duration(400)}>
          <Card padding="none" className="mb-4 overflow-hidden">
            <View className="flex-row items-center p-4 bg-primary/10">
              <Crown size={24} color="#ffd801" />
              <View className="ml-3 flex-1">
                <Text className="text-primary font-sans-semibold">
                  Active Member
                </Text>
                <Text className="text-text-muted text-sm font-sans">
                  Access to all training programs
                </Text>
              </View>
            </View>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(150).duration(400)}>
          <Card padding="none" className="mb-4">
            {menuItems.map((item, index) => (
              <Pressable
                key={item.label}
                onPress={item.onPress}
                className={`flex-row items-center justify-between p-4 ${
                  index < menuItems.length - 1 ? "border-b border-border-void" : ""
                }`}
              >
                <View className="flex-row items-center gap-3">
                  <item.icon size={20} color="#a1a1aa" />
                  <Text className="text-text-main font-sans">{item.label}</Text>
                </View>
                <ChevronRight size={20} color="#a1a1aa" />
              </Pressable>
            ))}
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(400)}>
          <Pressable
            onPress={handleSignOut}
            className="flex-row items-center gap-3 p-4 bg-surface rounded-[1rem]"
          >
            <LogOut size={20} color="#ff00ff" />
            <Text className="text-neon-magenta font-sans-semibold">
              Sign Out
            </Text>
          </Pressable>
        </Animated.View>

        <View className="flex-1" />

        <Animated.View
          entering={FadeInDown.delay(250).duration(400)}
          className="items-center pb-4"
        >
          <Text className="text-text-muted text-xs font-sans">
            FgFitness v1.0.0
          </Text>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}
