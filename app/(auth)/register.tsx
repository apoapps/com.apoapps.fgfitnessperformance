import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RegisterForm } from "@/components/features/auth/RegisterForm";

export default function RegisterScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 justify-center px-6">
        <RegisterForm />
      </View>
    </SafeAreaView>
  );
}
