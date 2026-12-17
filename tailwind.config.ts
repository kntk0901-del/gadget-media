import type { Config } from "tailwindcss";

// Light "product studio" palette: white page, neutral greys, cobalt for actions,
// and a single yellow reserved for the pickup sticker.
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "Hiragino Sans", "Yu Gothic UI", "Meiryo", "system-ui", "sans-serif"],
        display: ["var(--font-sans)", "Hiragino Sans", "Yu Gothic UI", "Meiryo", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        bg: { DEFAULT: "#ffffff", soft: "#f3f5f7", elev: "#e8ebef" },
        ink: { DEFAULT: "#12161c", soft: "#3b434d", muted: "#66707c", line: "#dce0e5" },
        accent: { DEFAULT: "#1f3be0", hover: "#1730c2", deep: "#1730c2" },
        pop: "#ffd83d",
        warn: "#b45309",
        live: "#d92d4f",
      },
      letterSpacing: { tightish: "-0.01em" },
      boxShadow: {
        ring: "0 0 0 1px rgba(18,22,28,0.08)",
        card: "none",
      },
      keyframes: {
        pulse2: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.5" } },
      },
      animation: { pulse2: "pulse2 1.6s ease-in-out infinite" },
    },
  },
  plugins: [],
};
export default config;
