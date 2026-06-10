import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#2B3990", // Space 3 royal blue
          dark: "#1F2A6B",
          light: "#3D4FC4",
        },
        carbon: "#161616", // Space 3 black
        paper: "#F6F7FB",
        leaf: "#3E9B4F", // accent inspired by the patio greenery
      },
      fontFamily: {
        sans: [
          "Inter",
          "Segoe UI",
          "Tahoma",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
