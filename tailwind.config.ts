import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        lumen: {
          red: "#E50914",
          "red-hover": "#F40612",
          black: "#0B0B0D",
          ink: "#141416",
          card: "#1A1A1E",
          line: "#2A2A2E",
          muted: "#A1A1AA",
        },
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      aspectRatio: {
        poster: "2 / 3",
      },
      boxShadow: {
        banner: "inset 0 -180px 80px -20px #0B0B0D",
      },
    },
  },
  plugins: [],
};

export default config;
