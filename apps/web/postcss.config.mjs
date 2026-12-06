// One PostCSS pipeline; each site's styles.css is its own Tailwind entry point
// (with its own @source and @theme), so every site gets a separate Tailwind build.
const config = {
  plugins: { "@tailwindcss/postcss": {} },
};

export default config;
