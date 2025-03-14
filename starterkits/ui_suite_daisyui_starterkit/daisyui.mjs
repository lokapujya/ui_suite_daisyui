import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const config =  {
  root: __dirname,
  'css': {
    'css': path.join (__dirname, 'css/*.pcss.css'),
    'components': path.join (__dirname, 'components/**/*.pcss.css'),
  }
};
