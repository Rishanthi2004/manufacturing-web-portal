import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        jt: {
          amber: "#FBBF24",
          amberHover: "#F59E0B",
          amberDark: "#D97706",
          brown: "#4A120D",
          brownDark: "#2F0906",
          brownLight: "#6B1D16",
          bg: "#09090B",
          card: "#121215",
          cardHover: "#18181B",
          border: "#27272A",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "sans-serif"],
        display: ["var(--font-montserrat)", "sans-serif"],
      },
      boxShadow: {
        amberGlow: "0 0 28px rgba(251, 191, 36, 0.25)",
        industrialCard: "0 12px 36px -8px rgba(0, 0, 0, 0.65)",
      },
    },
  },
  plugins: [],
};

export default config;
