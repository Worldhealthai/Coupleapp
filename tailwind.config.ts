import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Deep, refined near-black plum base (less saturated = more premium)
        ink: {
          DEFAULT: "#140910",
          soft: "#1B0E16",
          card: "#221420",
          line: "#33202E",
        },
        // Brand rose — warm, confident, less neon
        blush: {
          50: "#FFF1F4",
          100: "#FFDCE4",
          200: "#FFB6C6",
          300: "#FF8AA5",
          400: "#FF5E82",
          500: "#F5396A",
          600: "#D31F54",
          700: "#A81543",
        },
        gold: {
          200: "#F7E4C4",
          300: "#EFCE97",
          400: "#E3AE63",
          500: "#CE8F42",
        },
        cream: "#FBEEF2",
        muted: "#B79AAC",
      },
      fontFamily: {
        display: ["var(--font-display)", "Fraunces", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "clink-gradient":
          "linear-gradient(135deg, #FF3D6F 0%, #FF5F6B 48%, #FF9463 100%)",
        "clink-radial":
          "radial-gradient(120% 120% at 50% 0%, #2E1626 0%, #140910 58%)",
        "gold-sheen":
          "linear-gradient(135deg, #EFCE97 0%, #E3AE63 60%, #CE8F42 100%)",
        // Sophisticated, muted duotone "portraits" — jewel tones, not neon.
        "portrait-rose":
          "linear-gradient(150deg, #5E1A34 0%, #9E3F5C 52%, #D07E96 100%)",
        "portrait-ember":
          "linear-gradient(150deg, #5A1E2C 0%, #9E3D4E 50%, #D08A5E 100%)",
        "portrait-dusk":
          "linear-gradient(150deg, #2E2350 0%, #5C3E72 52%, #A56A92 100%)",
        "portrait-sage":
          "linear-gradient(150deg, #1F3A30 0%, #3E6353 52%, #7FA085 100%)",
        "portrait-slate":
          "linear-gradient(150deg, #1E2A40 0%, #37506B 52%, #6A8AA6 100%)",
        "portrait-clay":
          "linear-gradient(150deg, #522018 0%, #94503C 52%, #CE9066 100%)",
        "portrait-bronze":
          "linear-gradient(150deg, #43260F 0%, #8A5A2E 52%, #C79A54 100%)",
        "portrait-indigo":
          "linear-gradient(150deg, #20204A 0%, #3E3E7A 52%, #7264A6 100%)",
      },
      boxShadow: {
        glow: "0 14px 44px -12px rgba(245, 57, 106, 0.5)",
        "glow-soft": "0 10px 30px -12px rgba(245, 57, 106, 0.32)",
        card: "0 24px 60px -28px rgba(0, 0, 0, 0.75)",
        gold: "0 10px 30px -10px rgba(227, 174, 99, 0.35)",
        lift: "0 2px 10px -2px rgba(0,0,0,0.4)",
      },
      borderRadius: {
        "4xl": "1.75rem",
        "5xl": "2.5rem",
      },
      keyframes: {
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "float-slow": "float-slow 7s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "fade-up": "fade-up 0.4s ease both",
      },
    },
  },
  plugins: [],
};

export default config;
