import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#1C1F26",
          light: "#2A2E38",
        },
        paper: {
          DEFAULT: "#EFEDE6",
          dim: "#E3E0D6",
        },
        moss: {
          DEFAULT: "#5B8C7B",
          dark: "#456B5D",
        },
        rust: {
          DEFAULT: "#C4523F",
          dark: "#A3402F",
        },
        gold: "#C9A24B",
      },
      fontFamily: {
        serif: ["'Source Serif 4'", "Georgia", "serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
