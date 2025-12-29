import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { Mail, Lock } from "lucide-react-native";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuthContext } from "@/lib/AuthContext";

export function LoginForm() {
  const router = useRouter();
  const { signIn } = useAuthContext();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    setError("");

    const { error: authError } = await signIn(email, password);

    if (authError) {
      setError(authError.message);
    }

    setLoading(false);
  };

  return (
    <View className="w-full">
      <View className="items-center mb-10">
        <Text className="text-primary text-4xl font-bold">FgFitness</Text>
        <Text className="text-text-muted text-base mt-2">Welcome back</Text>
      </View>

      <View className="gap-4 mb-6">
        <Input
          label="Email"
          placeholder="your@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          icon={<Mail size={20} color="#a1a1aa" />}
        />
        <Input
          label="Password"
          placeholder="••••••••"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          icon={<Lock size={20} color="#a1a1aa" />}
        />
      </View>

      {error ? (
        <Text className="text-error text-sm text-center mb-4">{error}</Text>
      ) : null}

      <Button onPress={handleLogin} loading={loading} size="lg">
        Sign In
      </Button>

      <View className="flex-row justify-center mt-6">
        <Text className="text-text-muted">Don't have an account? </Text>
        <Pressable onPress={() => router.push("/register")}>
          <Text className="text-primary font-semibold">Sign Up</Text>
        </Pressable>
      </View>
    </View>
  );
}
