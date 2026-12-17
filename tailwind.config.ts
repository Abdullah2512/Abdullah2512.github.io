import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: { 50: "#FFFAF2", 100: "#FBF4E8", 200: "#F3E7D3" },
        sand: { 300: "#E8D5B7", 400: "#D9BF98" },
        apricot: { 400: "#F0A66B", 500: "#E88F4F", 600: "#C06A2B" },
        ink: { 900: "#3A2A1F", 700: "#5C4635", 500: "#7D6552" },
      },
      fontFamily: { display: ["var(--font-display)", "Georgia", "serif"], sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
