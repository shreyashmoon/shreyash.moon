import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b0e13",
        coal: "#11151d",
        panel: "#161b25",
        line: "rgba(255,255,255,0.09)",
        // Developer palette experiment: vermilion + sage, beige waves.
        electric: "#e73213",
        turq: "#6f948c",
        aqua: "#9dbeb7",
        sun: "#facc15",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
