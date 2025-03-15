// Importing required modules and functions
import { defineConfig } from 'vite'; // Importing the defineConfig function from Vite to create a configuration object
import { resolve } from 'path'; // Importing resolve from path to create absolute paths
import { promises as fs } from 'fs'; // Importing file system promises for async file operations
import { join } from 'path'; // Importing join for path manipulation
import { globSync } from 'glob'; // Importing globSync for matching file patterns

/**
 * Lists all subfolders in the components directory
 * @param {string} componentsPath - Path to the components directory (default: './components')
 * @returns {Promise<string[]>} - Promise resolving to an array of subfolder names
 */
async function listComponentFolders(componentsPath = './components') {
  try {
    // Step 1: Check if the components directory exists
    try {
      await fs.access(componentsPath); // Checks for accessibility of the specified path
    } catch (error) {
      // If the directory does not exist, throw an error with a descriptive message
      throw new Error(`Components directory not found: ${componentsPath}`);
    }

    // Step 2: Read the directory contents
    const files = await fs.readdir(componentsPath); // Asynchronously read the directory and get file names

    // Step 3: Filter for directories only
    const folderPaths = await Promise.all(
      files.map(async (file) => {
        // Map over the files and get stats for each file
        const fullPath = join(componentsPath, file); // Combine path for each file
        const stats = await fs.stat(fullPath); // Get file stats
        const isDirectory = stats.isDirectory(); // Check if the file is a directory
        return { name: file, isDirectory, path: fullPath }; // Return an object containing name, directory status, and path
      })
    );

    // Filter only directories and return their names
    const folders = folderPaths
      .filter(item => item.isDirectory) // Keep only the directories
      .map(folder => folder.name); // Map to an array of their names

    return folders; // Return the list of folder names
  } catch (error) {
    // Log error if something goes wrong during the process
    console.error('Error listing component folders:', error.message);
    throw error; // Re-throw the error for upstream handling
  }
}

// Vite configuration - more info on https://vitejs.dev/config/
export default defineConfig(async () => {
  try {
    // Get component folders within the specified path
    const components = await listComponentFolders('./components');

    // Log a message if no subfolders are found
    if (components.length === 0) {
      console.error('No subfolders found in the components directory.');
    }

    // Create an object to hold CSS entry points
    const entries = {};
    components.forEach(component => {
      // Use glob to find all .pcss.css files in each component's directory
      const files = globSync(`components/${component}/**/*.pcss.css`);
      files.forEach(file => {
        // Create an object key by removing the .pcss.css extension
        const key = file.replace('.pcss.css', '');
        entries[key] = resolve(__dirname, file); // Map the key to the resolved file path
      });
    });

    // Return the Vite configuration object
    return {
      root: "dist/css", // Set the root directory for the build
      css: {
        postcss: true, // Enable PostCSS processing
      },
      build: {
        rollupOptions: {
          input: {
            style: resolve(__dirname, "src/css/input.css"), // Define the main style input
            ...entries, // Spread the dynamically created entries into the input
          },
          output: {
            dir: ".", // The output directory for the build
            assetFileNames: (assetInfo) => {
              // Customize file naming for generated assets
              if (assetInfo.names.indexOf('style.css') > -1) {
                // If it's the style.css file, output it without a hash
                return "dist/css/[name].[ext]";
              }
              // Otherwise, include a hash in other files' names for cache busting
              return "[name].[ext]";
            },
            manualChunks: undefined, // No manual chunking configured
          },
        },
      },
      clean: true, // Clean the output directory before building
    };
  } catch (error) {
    // Log error if configuration building fails
    console.error('Failed to build configuration:', error.message);
    process.exit(1); // Exit the process with an error code
  }
});
