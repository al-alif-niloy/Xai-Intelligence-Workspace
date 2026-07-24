import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
    extend: {
      colors: { border: "hsl(var(--border))", background: "hsl(var(--background))", foreground: "hsl(var(--foreground))" },
      fontFamily: { sans: ["Manrope", "sans-serif"], mono: ["DM Mono", "monospace"] },
    },
  },
  plugins: [],
} satisfies Config;
