// Tailwind v4 config (loaded from app/globals.css via @config).
// Brand palette is a TEMPORARY placeholder: swap these values for the school's real colours.
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Primary: deep "road-sign" blue
        brand: {
          50: "#eff5ff",
          100: "#dbe8fe",
          200: "#bfd5fe",
          300: "#93b8fd",
          400: "#6091f9",
          500: "#3b6cf4",
          600: "#2550e9",
          700: "#1d3dd6",
          800: "#1e33ad",
          900: "#1e3088",
          950: "#161f53",
        },
        // Accent: traffic-light amber, used sparingly for highlights and CTAs
        accent: {
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
        },
        ink: {
          DEFAULT: "#0f172a",
          muted: "#475569",
          soft: "#64748b",
        },
      },
    },
  },
};

export default config;
