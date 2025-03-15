import { defineConfig } from 'vite';
import { resolve } from 'path';
import { promises as fs } from 'fs';
import { join } from 'path';
import { globSync } from 'glob';

/**
 * Lists all subfolders in the components directory
 * @param {string} componentsPath - Path to the components directory (default: './components')
 * @returns {Promise<string[]>} - Promise resolving to an array of subfolder names
 */
async function listComponentFolders(componentsPath = './components') {
  try {
    // Step 1: Check if the components directory exists
    try {
      await fs.access(componentsPath);
    } catch (error) {
      throw new Error(`Components directory not found: ${componentsPath}`);
    }

    // Step 2: Read the directory contents
    const files = await fs.readdir(componentsPath);

    // Step 3: Filter for directories only
    const folderPaths = await Promise.all(
      files.map(async (file) => {
        const fullPath = join(componentsPath, file);
        const stats = await fs.stat(fullPath);
        const isDirectory = stats.isDirectory();
        return { name: file, isDirectory, path: fullPath };
      })
    );

    // Filter only directories and return their names
    const folders = folderPaths
      .filter(item => item.isDirectory)
      .map(folder => folder.name);

    return folders;
  } catch (error) {
    console.error('Error listing component folders:', error.message);
    throw error;
  }
}

// https://vitejs.dev/config/
export default defineConfig(async () => {
  try {
    // Get component folders
    const components = await listComponentFolders('./components');

    if (components.length === 0) {
      console.error('No subfolders found in the components directory.');
    }

    // Create entries object
    const entries = {};
    components.forEach(component => {
      const files = globSync(`components/${component}/**/*.pcss.css`);
      files.forEach(file => {
        const key = file.replace('.pcss.css', '');
        entries[key] = resolve(__dirname, file);
      });
    });
    return {
      root: "dist/css",
      css: {
        postcss: true, // This will use your postcss.config.js
      },
      build: {
        rollupOptions: {
          input: {
            style: resolve(__dirname, "src/css/input.pcss.css"),
            ...entries,
          },
          output: {
            dir: ".",
            assetFileNames: (assetInfo) => {
              if (assetInfo.names.indexOf('style.css') > -1) {
                return "dist/css/[name].[ext]"; // Keep file unhashed
              }
              return "[name].[ext]"; // Hash other entry files
            },
            manualChunks: undefined,
          },
        },
      },
      clean: true,
    };
  } catch (error) {
    console.error('Failed to build configuration:', error.message);
    process.exit(1);
  }
});
