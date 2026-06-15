import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        aurelia: {
          dark: "#0B111C",
          navy: "#111827",
          ivory: "#F6F1E8",
          beige: "#D8C3A5",
          gold: "#C8A45D",
          muted: "#A7A29A",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 44px rgba(200, 164, 93, 0.18)",
        premium: "0 24px 80px rgba(0, 0, 0, 0.35)",
      },
      backgroundImage: {
        "soft-radial": "radial-gradient(circle at top left, rgba(200,164,93,0.18), transparent 34%), radial-gradient(circle at bottom right, rgba(216,195,165,0.08), transparent 32%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseMarker: {
          "0%": { transform: "scale(0.8)", opacity: "0.85" },
          "70%": { transform: "scale(2.5)", opacity: "0" },
          "100%": { transform: "scale(2.5)", opacity: "0" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "pulse-marker": "pulseMarker 2.4s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
