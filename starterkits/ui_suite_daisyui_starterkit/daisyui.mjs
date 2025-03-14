import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const config =  {
  'css': [
    path.join (__dirname, 'css/*.pcss.css'),
    path.join (__dirname, 'components/**/*.pcss.css'),
  ]
};
