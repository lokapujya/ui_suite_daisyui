// Importing the necessary dependencies
import stylelint from "stylelint"; // A post-processing tool for CSS to help enforce consistent styles

export default (ctx) => ({
  // Setting the 'map' option for source map support.
  // If 'ctx.options.map' is defined, it uses that; otherwise, it defaults to 'false'.
  map: ctx.options?.map || false,

  // Defining the 'plugins' object, which contains PostCSS plugins to be used
  plugins: {
    // First, using 'postcss-import' to enable importing CSS files
    "postcss-import": {
      // Specifying the plugins to be used within 'postcss-import'
      plugins: [
        // Adding Stylelint as a plugin for linting CSS
        stylelint()
      ]
    },
    // Enabling nested CSS syntax support
    "postcss-nested": {},

    // Integrating Tailwind CSS with PostCSS for utility-first styling
    "@tailwindcss/postcss": {},

    // Sorting media queries for better performance and readability
    "postcss-sort-media-queries": {},

    // Adding Autoprefixer to ensure compatibility with older browsers
    autoprefixer: {},

    // Conditionally including 'cssnano' for CSS minification only in 'production' environment
    ...(process.env.NODE_ENV === "production"
      ? { cssnano: { preset: "default" } } // Using the default preset for cssnano
      : {}), // If not in production, nothing is added
  },
});
