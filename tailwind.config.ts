import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Manrope'", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#f0f7ff",
          100: "#d7e9ff",
          200: "#b3d5ff",
          300: "#82b6ff",
          400: "#4d90ff",
          500: "#2d6bfa",
          600: "#1d4ae3",
          700: "#173ab5",
          800: "#153291",
          900: "#132d78",
        },
        accent: "#f59e0b",
        dark: "#0b1021",
      },
      backgroundImage: {
        "mesh-radial": "radial-gradient(circle at 20% 20%, rgba(45,107,250,0.25) 0, transparent 25%), radial-gradient(circle at 80% 0%, rgba(245,158,11,0.18) 0, transparent 30%), radial-gradient(circle at 10% 80%, rgba(19,45,120,0.2) 0, transparent 28%)",
      },
      boxShadow: {
        card: "0 25px 50px -12px rgba(0,0,0,0.3)",
        soft: "0 10px 30px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
