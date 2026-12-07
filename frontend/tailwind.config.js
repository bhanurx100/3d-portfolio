/** @type {import('tailwindcss').Config} */
const c = (v) => `rgb(var(${v}) / <alpha-value>)`;

module.exports = {
  // `overline` is a Tailwind utility; without this the app's own eyebrow-label class draws a line above the text.
  blocklist: ["overline"],
  content: ["./src/**/*.{js,jsx,ts,tsx,mdx}"],
  theme: {
    extend: {
      // Theme-aware colours: values flip between light and dark via CSS variables in globals.css.
      colors: {
        page: c("--c-page"),
        surface: c("--c-surface"),
        raised: c("--c-raised"),
        fg: c("--c-fg"),
        ink: c("--c-ink"),
        mut: c("--c-mut"),
        em: c("--c-em"),
      },
    },
  },
  plugins: [],
};
