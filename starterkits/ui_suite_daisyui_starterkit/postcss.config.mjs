
import stylelint from "stylelint";
import tailwind from "@tailwindcss/postcss";
import reporter from 'postcss-reporter';
export default {
  plugins: [
    stylelint,
    tailwind,
    reporter
  ]
};
