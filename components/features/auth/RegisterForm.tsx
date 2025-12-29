import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { Mail, Lock, User } from "lucide-react-native";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuthContext } from "@/lib/AuthContext";

export function RegisterForm() {
  const router = useRouter();
  const { signUp } = useAuthContext();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!email || !password || !confirmPassword) {
      setError("Please fill in all fields");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    setError("");

    const { error: authError } = await signUp(email, password);

    if (authError) {
      setError(authError.message);
    }

    setLoading(false);
  };

  return (
    <View className="w-full">
      <View className="items-center mb-10">
        <Text className="text-primary text-4xl font-display-bold">
          FgFitness
        </Text>
        <Text className="text-text-muted text-base font-sans mt-2">
          Create your account
        </Text>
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
        <Input
          label="Confirm Password"
          placeholder="••••••••"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          icon={<Lock size={20} color="#a1a1aa" />}
        />
      </View>

      {error ? (
        <Text className="text-error text-sm font-sans text-center mb-4">
          {error}
        </Text>
      ) : null}

      <Button onPress={handleRegister} loading={loading} size="lg">
        Create Account
      </Button>

      <View className="flex-row justify-center mt-6">
        <Text className="text-text-muted font-sans">
          Already have an account?{" "}
        </Text>
        <Pressable onPress={() => router.push("/login")}>
          <Text className="text-primary font-sans-semibold">Sign In</Text>
        </Pressable>
      </View>
    </View>
  );
}
