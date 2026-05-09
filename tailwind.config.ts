import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        violet: {
          50: "#f5f1ff",
          100: "#ece2ff",
          200: "#d8c6ff",
          300: "#bb9bff",
          400: "#9968ff",
          500: "#7c3aed",
          600: "#6b21d6",
          700: "#5917b4",
          800: "#481392",
          900: "#3a1077",
          950: "#220a4a",
        },
        ink: {
          DEFAULT: "#0b0820",
          soft: "#1a1438",
          muted: "#5d5878",
        },
        cream: "#f6f4ff",
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Inter",
          "'Segoe UI'",
          "Roboto",
          "'Helvetica Neue'",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "'JetBrains Mono'",
          "Menlo",
          "Consolas",
          "'Liberation Mono'",
          "monospace",
        ],
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,8,32,0.04), 0 8px 28px rgba(11,8,32,0.07)",
        ring: "0 0 0 1px rgba(124,58,237,0.18), 0 12px 40px rgba(124,58,237,0.18)",
      },
      maxWidth: {
        container: "1200px",
      },
      backgroundImage: {
        "rutter-hero":
          "radial-gradient(60% 80% at 80% 10%, rgba(217,70,239,0.55) 0%, rgba(217,70,239,0) 60%), radial-gradient(70% 90% at 10% 90%, rgba(37,99,235,0.55) 0%, rgba(37,99,235,0) 60%), linear-gradient(135deg, #1a1147 0%, #2d1a87 50%, #5b1da7 100%)",
        "rutter-soft":
          "radial-gradient(60% 70% at 50% 0%, rgba(124,58,237,0.16) 0%, rgba(124,58,237,0) 65%), linear-gradient(180deg, #ffffff 0%, #faf8ff 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
