import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#102F5B",
        gold: "#D6A63A",
        cream: "#FFF9ED",
        ink: "#182538"
      },
      boxShadow: { soft: "0 18px 50px rgba(16,47,91,0.10)" }
    },
  },
  plugins: [],
};
export default config;
