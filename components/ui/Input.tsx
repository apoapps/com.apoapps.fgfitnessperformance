import { useState } from "react";
import { View, TextInput, Text, Pressable } from "react-native";
import { Eye, EyeOff } from "lucide-react-native";
import type { TextInputProps } from "react-native";

interface InputProps extends Omit<TextInputProps, "style"> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export function Input({
  label,
  error,
  icon,
  secureTextEntry,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View className="w-full">
      {label && <Text className="text-text-muted text-sm mb-2">{label}</Text>}
      <View
        className={`flex-row items-center bg-surface-highlight rounded-2xl px-4 h-14 border-2 ${
          isFocused ? "border-primary" : "border-transparent"
        } ${error ? "border-error" : ""}`}
      >
        {icon && <View className="mr-3">{icon}</View>}
        <TextInput
          {...props}
          secureTextEntry={secureTextEntry && !showPassword}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholderTextColor="#71717a"
          className="flex-1 text-text-main text-base"
        />
        {secureTextEntry && (
          <Pressable onPress={() => setShowPassword(!showPassword)}>
            {showPassword ? (
              <EyeOff size={20} color="#a1a1aa" />
            ) : (
              <Eye size={20} color="#a1a1aa" />
            )}
          </Pressable>
        )}
      </View>
      {error && <Text className="text-error text-sm mt-1">{error}</Text>}
    </View>
  );
}
