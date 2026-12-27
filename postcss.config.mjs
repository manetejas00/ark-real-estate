// The production build uses Webpack; the Turbopack loader does not run there.
// Compile Tailwind utilities through PostCSS for both build pipelines.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
