import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep ink-charcoal — the agency's primary colour (solid, serious,
        // trustworthy; deliberately NOT the dental builds' petrol, plum,
        // navy or terracotta). Brass secondary, warm stone background.
        navy: {
          50: "#eef1ee",
          100: "#d8e0d9",
          200: "#b3c2b6",
          300: "#879c8c",
          400: "#5f7a68",
          500: "#45604f",
          600: "#33493c",
          700: "#27382e",
          800: "#1d2a22",
          900: "#141d17",
          950: "#0b120d",
        },
        // Brass — the accent (buttons, highlights), used sparingly.
        accent: {
          DEFAULT: "#a67c2e",
          dark: "#86631f",
          light: "#f7efdd",
        },
        gold: "#c9a227",
        ice: "#f8f6f1",
        mist: "#ece7db",
        ink: "#16211b",
        muted: "#5a6a60",
      },
      fontFamily: {
        display: ['"Fraunces"', '"Inter"', "serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
        quote: ['"Fraunces"', "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
