import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Pearl + deep plum + dusty rose — the Dermotique palette.
        // Elegant and clinical-glow: pearl base, deep plum ink, dusty
        // rose as the single accent. Deliberately NOT the dental builds'
        // forest green, navy+vivid blue, plum+honey or slate+teal.
        // Token names are kept from the shared skeleton so components
        // work unchanged; only the values change.
        navy: {
          50: "#f9f1f5",
          100: "#f2e2ea",
          200: "#e3c3d2",
          300: "#cda0b8",
          400: "#b57e9c",
          500: "#9a5f80",
          600: "#7c4666",
          700: "#5e3349",
          800: "#3a1f3d",
          900: "#2c162e",
          950: "#1d0e1f",
        },
        // Dusty rose — the accent (buttons, highlights).
        accent: {
          DEFAULT: "#b76e79",
          dark: "#9d5560",
          light: "#f2e2ea",
        },
        ice: "#fbf7f4",
        mist: "#f3e7e2",
        gold: "#c9a227",
        ink: "#3a1f3d",
        muted: "#6b5560",
      },
      fontFamily: {
        display: ['"Fraunces"', '"Georgia"', "serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
