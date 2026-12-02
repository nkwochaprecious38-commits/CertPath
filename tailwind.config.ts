import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#181822", ink2: "#484960", mute: "#6d6e87", line: "#eaeaf1",
        brand: { DEFAULT: "#5e05c4", dark: "#260048", deep: "#1e0537", soft: "#edf0ff", hero: "#9a99ff", hero2: "#9392f3", banner: "#a9a8ff" },
        paper: "#fcfcfa",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      borderRadius: { pill: "999px" },
    },
  },
  plugins: [],
} satisfies Config;
