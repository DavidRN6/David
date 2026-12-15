/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // كل الألوان بتقرا من CSS variables فى :root (src/index.css)
      colors: {
        bg: "var(--color-bg)",
        ink: "var(--color-ink)",
        cream: "var(--color-cream)",
        ghost: "var(--color-ghost)",
        muted: "var(--color-muted)",
        surface: "var(--color-surface)",
        paper: "var(--color-paper)",
        "paper-ink": "var(--color-paper-ink)",
        accent: "var(--color-accent)",
        line: "var(--color-line)",
        "works-bg": "var(--works-bg)",
        "works-fg": "var(--works-fg)",
        "works-muted": "var(--works-muted)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
