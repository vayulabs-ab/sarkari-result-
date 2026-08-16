import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // MeraSafar design system (redesign pass) — use these everywhere,
        // don't hand-pick colors per component.
        primary: {
          DEFAULT: "#4F46E5",
          dark: "#3730A3",
        },
        accent: {
          // Reserved ONLY for countdowns, "apply now" CTAs, and urgency
          // states. Do not use for anything else.
          DEFAULT: "#F59E0B",
        },
        "accent-alt": {
          // Reserved ONLY for "verified" / success states.
          DEFAULT: "#84CC16",
        },
        bg: "#FAFAF9",
        ink: {
          DEFAULT: "#1C1917",
          muted: "#78716C",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "ui-sans-serif", "system-ui", "sans-serif"],
        body: [
          "var(--font-body)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Noto Sans",
          "Noto Sans Devanagari",
          "Arial",
          "sans-serif",
        ],
      },
      keyframes: {
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        "fill-bar": {
          from: { width: "0%" },
          to: { width: "var(--fill-to, 100%)" },
        },
      },
      animation: {
        "pulse-dot": "pulse-dot 1.8s ease-in-out infinite",
        "fill-bar": "fill-bar 700ms ease-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;
