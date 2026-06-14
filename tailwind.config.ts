import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs: "320px",
      sm: "375px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
    extend: {
      colors: {
        background: {
          DEFAULT: "#0A0F1E",
          secondary: "#111827",
          tertiary: "#1A1F36",
        },
        primary: {
          DEFAULT: "#8B5CF6",
          50:  "#F3EEFF",
          100: "#E9DEFF",
          200: "#D4BFFF",
          300: "#B794F6",
          400: "#A378F6",
          500: "#8B5CF6",
          600: "#7C3AED",
          700: "#6D28D9",
          800: "#5B21B6",
          900: "#4C1D95",
        },
        accent: {
          DEFAULT: "#06B6D4",
          50:  "#ECFEFF",
          100: "#CFFAFE",
          200: "#A5F3FC",
          300: "#67E8F9",
          400: "#22D3EE",
          500: "#06B6D4",
          600: "#0891B2",
          700: "#0E7490",
          800: "#155E75",
          900: "#164E63",
        },
        surface: {
          DEFAULT: "rgba(255, 255, 255, 0.05)",
          hover:    "rgba(255, 255, 255, 0.08)",
          border:   "rgba(255, 255, 255, 0.10)",
          elevated: "rgba(255, 255, 255, 0.12)",
        },
        text: {
          primary:   "#F8FAFC",
          secondary: "#94A3B8",
          muted:     "#64748B",
        },
      },
      fontFamily: {
        sans:    ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
        mono:    ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        glass:          "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
        "glass-sm":     "0 4px 16px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
        "glass-lg":     "0 16px 64px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
        glow:           "0 0 20px rgba(139, 92, 246, 0.3)",
        "glow-accent":  "0 0 20px rgba(6, 182, 212, 0.3)",
        "glow-lg":      "0 0 40px rgba(139, 92, 246, 0.4), 0 0 80px rgba(139, 92, 246, 0.1)",
        "inner-glow":   "inset 0 0 20px rgba(139, 92, 246, 0.1)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-gradient":   "linear-gradient(135deg, #0A0F1E 0%, #1A0B3E 50%, #0A0F1E 100%)",
        "card-gradient":   "linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(6, 182, 212, 0.05) 100%)",
        "mesh-gradient":   "radial-gradient(at 40% 20%, rgba(139, 92, 246, 0.15) 0%, transparent 50%), radial-gradient(at 80% 0%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)",
      },
      // Only interaction-triggered animations remain
      animation: {
        "slide-up":  "slide-up 0.5s ease-out",
        "slide-down":"slide-down 0.5s ease-out",
        "fade-in":   "fade-in 0.5s ease-out",
        "scale-in":  "scale-in 0.3s ease-out",
        "pulse-slow":"pulse 4s ease-in-out infinite",
      },
      keyframes: {
        "slide-up": {
          "0%":   { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)",    opacity: "1" },
        },
        "slide-down": {
          "0%":   { transform: "translateY(-20px)", opacity: "0" },
          "100%": { transform: "translateY(0)",     opacity: "1" },
        },
        "fade-in": {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scale-in": {
          "0%":   { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)",    opacity: "1" },
        },
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      spacing: {
        "18":  "4.5rem",
        "88":  "22rem",
        "100": "25rem",
        "112": "28rem",
        "128": "32rem",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
