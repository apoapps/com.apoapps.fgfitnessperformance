/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#ffd801",
        "primary-dark": "#ccad00",
        background: "#0A0A0A",
        surface: "#121212",
        "surface-highlight": "#18181b",
        "text-main": "#EDEDED",
        "text-muted": "#A1A1AA",
        "border-void": "#27272a",
        "neon-yellow": "#e3ff00",
        "neon-cyan": "#00f3ff",
        "neon-magenta": "#ff00ff",
        error: "#ef4444",
        success: "#22c55e",
        warning: "#f59e0b",
      },
      fontFamily: {
        sans: ["SplineSans_400Regular", "system-ui", "sans-serif"],
        "sans-medium": ["SplineSans_500Medium", "system-ui", "sans-serif"],
        "sans-semibold": ["SplineSans_600SemiBold", "system-ui", "sans-serif"],
        "sans-bold": ["SplineSans_700Bold", "system-ui", "sans-serif"],
        display: ["Antonio_400Regular", "system-ui", "sans-serif"],
        "display-bold": ["Antonio_700Bold", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "1rem": "1rem",
        "2rem": "2rem",
        "3rem": "3rem",
      },
    },
  },
  plugins: [],
};
