import stylelint from "stylelint";
import autoprefixer from "autoprefixer";

export default (ctx) => ({
  map: ctx.options?.map || false,
  plugins: {
    "postcss-import": {
      plugins: [
        stylelint()
      ]
    },
    "postcss-nested": {},
    "@tailwindcss/postcss": {},
    "postcss-sort-media-queries": {},
    autoprefixer: {},
    ...(process.env.NODE_ENV === "production"
      ? { cssnano: { preset: "default" } }
      : {}),
  },
});
