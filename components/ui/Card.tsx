import { View } from "react-native";
import type { ViewProps } from "react-native";

interface CardProps extends ViewProps {
  variant?: "default" | "elevated";
  padding?: "none" | "sm" | "md" | "lg";
}

export function Card({
  children,
  variant = "default",
  padding = "md",
  className = "",
  ...props
}: CardProps) {
  const paddingStyles = {
    none: "",
    sm: "p-3",
    md: "p-4",
    lg: "p-6",
  };

  const variantStyles = {
    default: "bg-surface",
    elevated: "bg-surface shadow-lg",
  };

  return (
    <View
      className={`
        ${variantStyles[variant]}
        ${paddingStyles[padding]}
        rounded-[1rem]
        ${className}
      `}
      {...props}
    >
      {children}
    </View>
  );
}
