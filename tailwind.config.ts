import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        bg2: "rgb(var(--bg2) / <alpha-value>)",
        a: "rgb(var(--a) / <alpha-value>)",
        ac2: "rgb(var(--b) / <alpha-value>)",
        tx: "rgb(var(--tx) / <alpha-value>)",
        mu: "rgb(var(--mu) / <alpha-value>)",
        line: "rgb(var(--tx) / 0.14)",
      },
      fontFamily: { sans: ["var(--font-manrope)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
