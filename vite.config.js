import { defineConfig } from 'vite';
import { resolve, join, relative } from 'path';
import { globSync } from 'glob';

/**
 * Defines glob patterns for CSS source files.
 */
const cssGlob = {
  '': 'css/**/*.pcss.css',
};

export default defineConfig(() => {
  const projectRoot = __dirname;

  // Generate entry points for Rollup
  const entries = Object.entries(cssGlob).reduce((acc, [folder, pattern]) => {
    const files = globSync(join(projectRoot, pattern));
    files.forEach((file) => {
      const outputKey = join(folder, relative(projectRoot, file)).replace('.pcss.css', '');
      acc[outputKey] = resolve(projectRoot, file);
    });
    return acc;
  }, {});


  return {
    css: {
      postcss: true,
    },

    build: {
      minify: process.env.NODE_ENV === 'production',
      rollupOptions: {
        input: entries,
        output: {
          assetFileNames: '[name].[ext]',
        },
      },
    },
  };
});
