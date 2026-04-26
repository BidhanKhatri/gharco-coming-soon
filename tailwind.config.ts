// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}", "./**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        gharco: {
          deep: "#2A0D0A",
          maroon: "#4A1712",
          blood: "#6B2418",
          accent: "#D64A2E",
          orange: "#E8892E",
          mustard: "#E3B23C",
          cream: "#F7E9D2",
          dark: "#120B09",
          paper: "#FFF4E8",
        },
      },
      fontFamily: {
        display: ["Bebas Neue", "sans-serif"], // Headline
        sans: ["Manrope", "sans-serif"],       // UI
      },
      backgroundImage: {
        "radial-gradient":
          "radial-gradient(circle at center, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
