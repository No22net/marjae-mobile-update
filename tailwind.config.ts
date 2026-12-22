import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0F14",
          800: "#121821",
          700: "#1A222E",
          600: "#27313F",
        },
        paper: "#F4F3EE",
        lime: {
          DEFAULT: "#C9F73A",
          400: "#D7FA62",
          500: "#B7E62B",
        },
        violet: {
          DEFAULT: "#6D5BF7",
          soft: "#EEEBFF",
        },
        coral: "#FF6B4A",
      },
      fontFamily: {
        sans: ["var(--font-vazirmatn)", "Tahoma", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,15,20,.04), 0 12px 32px -18px rgba(11,15,20,.25)",
        lift: "0 24px 60px -28px rgba(11,15,20,.45)",
        lime: "0 14px 34px -12px rgba(183,230,43,.7)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: ".45" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        float: "float 6s ease-in-out infinite",
        pulseSoft: "pulseSoft 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
