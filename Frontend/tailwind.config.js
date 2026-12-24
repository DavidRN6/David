import plugin from "tailwindcss/plugin";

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
  plugins: [
    // variants للشاشات القصيرة (بتستخدمها Hero.jsx و Chat.jsx).
    // :is(html *) بيزوّد الـ specificity شوية، عشان short/tiny يكسبوا على max-md و max-[979px]
    // زى ما كانوا بيكسبوا فى Hero.css (Tailwind بيرتب الـ variants المخصصة قبل max-*).
    plugin(({ addVariant }) => {
      addVariant("short", "@media (max-height: 600px) { &:is(html *) }");
      addVariant(
        "tiny",
        "@media (max-height: 500px) and (min-width: 540px) { &:is(html *) }",
      );
    }),
  ],
};
