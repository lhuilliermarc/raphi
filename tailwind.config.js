/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        sfr: {
          "primary":         "#cc1a1a",
          "primary-content": "#ffffff",
          "secondary":       "#8b0000",
          "accent":          "#e63333",
          "accent-content":  "#ffffff",
          "neutral":         "#3a0000",
          "neutral-content": "#ffffff",
          "base-100":        "#1a0000",
          "base-200":        "#2a0000",
          "base-300":        "#3a0000",
          "base-content":    "#ffffff",
          "info":            "#e0a0a0",
          "success":         "#4ade80",
          "warning":         "#facc15",
          "error":           "#f87171",
        },
      },
    ],
    darkTheme: "sfr",
  },
}