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
        // ExamSafar design system (calm teal/gold palette) — use these
        // everywhere, don't hand-pick colors per component.
        primary: {
          DEFAULT: "#2A6F77",
          dark: "#1F5257",
        },
        accent: {
          // Reserved ONLY for CTAs, countdowns, and urgency states. Do not
          // use for anything else, or urgency signals lose meaning.
          DEFAULT: "#D9A441",
          // Darkest shade in the gold family — for text/icons placed on an
          // `accent`-colored background (never plain black on a color chip).
          dark: "#7A4E12",
        },
        success: {
          // Reserved ONLY for verified/completed/done states.
          DEFAULT: "#6B9E78",
        },
        bg: "#FAF9F6",
        ink: {
          DEFAULT: "#2D2A26",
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
