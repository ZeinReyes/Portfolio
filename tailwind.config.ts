import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'EB Garamond'", "Georgia", "serif"],
        mono: ["'JetBrains Mono'", "monospace"],
        sans: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        cream: {
          50: "#FDFBF7",
          100: "#F8F4EC",
          200: "#EFE8D8",
        },
        ink: {
          900: "#1A1612",
          800: "#2D2822",
          700: "#3D3830",
        },
        accent: {
          red: "#B91C1C",
          gold: "#92400E",
        }
      }
    },
  },
  plugins: [],
};
export default config;
