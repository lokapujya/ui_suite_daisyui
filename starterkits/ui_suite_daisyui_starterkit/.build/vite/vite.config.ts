import { defineConfig } from 'vite'
import { globSync } from 'glob';
import {config} from '../../daisyui.mjs';
import path from 'path';

let files = {};
for (let i in config.css) {
  const entries = Object.fromEntries(globSync(config.css[i]).map(file => [
    path.dirname(file).replace(config.root + '/', '') + '/',
    file
  ]));
  files = {...files, ...entries}
}

export default defineConfig({
  root: '../../',
  build: {
    cssCodeSplit: true,
    rollupOptions: {
      input: files,
    },
  },
})
