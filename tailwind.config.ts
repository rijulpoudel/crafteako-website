import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "gallery-white": "#FFFFFF",
        "warm-stone": "#F6F4F0",
        "footer-sky": "#1C3048",
        "brand-slate": "#344D66",
        "pure-ink": "#141413",
        graphite: "#5B5A55",
        hairline: "#E5E2DB",
        terracotta: "#B34E3C",
      },
      fontFamily: {
        serif: ["var(--font-newsreader)", "Georgia", "serif"],
        editorial: ["var(--font-newsreader)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        geo: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
