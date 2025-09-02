import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-signika)', 'sans-serif'],
      },
      colors: {
        'badge-text': '#2C329F',
        'main': '#0F0823',
        'close-btn': '#FFFFFF1A',
        'timer-border': '#88725B',
        'timer-background': '#282337B2'
      },
    },
  },
  plugins: [],
} satisfies Config;
