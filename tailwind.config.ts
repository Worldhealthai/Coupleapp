import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  // Gradient color utilities are composed dynamically from data in src/lib,
  // so safelist the palette + gradient stops used by couple/activity/vibe tiles.
  safelist: [
    { pattern: /(from|via|to)-(emerald|teal|cyan|sky|indigo|violet|fuchsia|purple|pink|rose|red|orange|amber|yellow|lime)-(300|400|500|600)/ },
  ],
  theme: {
    extend: {
      colors: {
        // Deep, moody, sexy base
        ink: {
          DEFAULT: "#160318",
          soft: "#1F0824",
          card: "#26102C",
          line: "#3A1B42",
        },
        // Hot playful brand pinks/corals
        blush: {
          50: "#FFF0F5",
          100: "#FFD9E6",
          200: "#FFB3CE",
          300: "#FF84AE",
          400: "#FF4E88",
          500: "#FF2D74",
          600: "#E51462",
          700: "#B60C4C",
        },
        // Warm champagne / sunset accent
        gold: {
          200: "#FDE7C0",
          300: "#FBD08A",
          400: "#F6B45A",
          500: "#EE9A3C",
        },
        cream: "#FFF3F6",
        muted: "#C9A9BE",
      },
      fontFamily: {
        display: ["var(--font-display)", "Fraunces", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "clink-gradient":
          "linear-gradient(135deg, #FF2D74 0%, #FF5E7E 45%, #FF9E5E 100%)",
        "clink-radial":
          "radial-gradient(120% 120% at 50% 0%, #3A1B42 0%, #160318 55%)",
        "gold-sheen":
          "linear-gradient(135deg, #FBD08A 0%, #F6B45A 60%, #EE9A3C 100%)",
      },
      boxShadow: {
        glow: "0 10px 40px -8px rgba(255, 45, 116, 0.55)",
        "glow-soft": "0 8px 30px -10px rgba(255, 45, 116, 0.35)",
        card: "0 20px 50px -20px rgba(0, 0, 0, 0.7)",
        gold: "0 10px 30px -8px rgba(246, 180, 90, 0.4)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      keyframes: {
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.8)", opacity: "0.7" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
      },
      animation: {
        "float-slow": "float-slow 6s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "pulse-ring": "pulse-ring 1.8s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
