import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#0d0d0d",
        carbon: "#161616",
        ember: "#CC2222",
        gold: "#E8B84B",
        cream: "#f0ece4",
        "ember-dark": "#991a1a",
        "gold-muted": "#c49a2e",
      },
      fontFamily: {
        bebas: ["'Bebas Neue'", "sans-serif"],
        nunito: ["'Nunito'", "sans-serif"],
        display: ["'Bebas Neue'", "sans-serif"],
      },
      backgroundImage: {
        "radial-dark":
          "radial-gradient(ellipse at 50% 0%, #1a0808 0%, #0d0d0d 60%)",
      },
    },
  },
  plugins: [],
};
export default config;
