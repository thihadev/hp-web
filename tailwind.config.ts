import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Theme-aware neutrals driven by CSS vars (see globals.css).
        // Dark mode keeps the exact current look; light mode is clean light.
        base: "rgb(var(--c-bg) / <alpha-value>)",
        panel: "rgb(var(--c-panel) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        brand: {
          50: "#e9eeff",
          100: "#c9d6ff",
          200: "#9bb0ff",
          300: "#6781ff",
          400: "#3558ff",
          500: "#0D2B8E",
          600: "#0a2273",
          700: "#091c5c",
          800: "#081645",
          900: "#050f30"
        },
        accent: {
          500: "#E91E8C",
          600: "#c81877"
        },
      },
      boxShadow: {
        glow: "0 20px 80px rgba(13, 43, 142, 0.28)"
      },
      backgroundImage: {
        hero: "linear-gradient(135deg, rgba(5,5,15,0.94), rgba(5,5,15,0.52))"
      }
    }
  },
  plugins: []
};

export default config;
