import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "background": "#ffffff",
        "foreground": "#0a0a0a",
        "primary": "#000000",
        "primaryForeground": "#ffffff",
        "secondary": "#f5f5f5",
        "secondaryForeground": "#404040",
        "muted": "#e5e5e5",
        "mutedForeground": "#737373",
        "accent": "#171717",
        "accentForeground": "#ffffff",
        "border": "#e5e5e5",
        "ring": "#000000",
        "destructive": "#dc2626",
        "destructiveForeground": "#ffffff",
        "card": "#ffffff",
        "cardForeground": "#0a0a0a",
        "popover": "#ffffff",
        "popoverForeground": "#0a0a0a"
      },
      fontFamily: {
        "sans": ["Inter", "system-ui", "sans-serif"],
        "serif": ["Georgia", "serif"],
        "mono": ["JetBrains Mono", "monospace"]
      },
      borderRadius: {
        "none": "0",
        "sm": "0.25rem",
        "DEFAULT": "0.375rem",
        "md": "0.5rem",
        "lg": "0.75rem",
        "xl": "1rem",
        "full": "9999px"
      },
      boxShadow: {
        "none": "none",
        "sm": "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        "DEFAULT": "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        "md": "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
        "lg": "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
        "xl": "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)"
      },
      maxWidth: {
        container: "1280px",
      },
      spacing: {
        "0": "0",
        "1": "0.25rem",
        "2": "0.5rem",
        "3": "0.75rem",
        "4": "1rem",
        "5": "1.25rem",
        "6": "1.5rem",
        "8": "2rem",
        "10": "2.5rem",
        "12": "3rem",
        "16": "4rem",
        "20": "5rem",
        "24": "6rem",
        "32": "8rem"
      },
    },
  },
  plugins: [],
} satisfies Config;
