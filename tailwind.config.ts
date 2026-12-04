import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        wine: { 950: "#03130e", 900: "#062018", 800: "#0c3327", 700: "#134a3a", 600: "#1b644e", 500: "#278267" },
        silk: "#f3e6dc",
        champagne: "#d8b98a",
        rose: "#bde5d9",
      },
      fontFamily: {
        display: ["'Bodoni Moda'", "Georgia", "serif"],
        body: ["Jost", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
