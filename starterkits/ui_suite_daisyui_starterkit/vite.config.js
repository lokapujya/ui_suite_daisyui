import { defineConfig } from 'vite';
import fs from 'fs';
import path from 'path';
import { resolve } from 'path';
import { globSync } from 'glob';
import postcss from 'postcss';
import tailwindcss from '@tailwindcss/postcss';
import autoprefixer from 'autoprefixer';

// Find all component subfolders
const getComponentDirs = () => {
  const componentsDir = path.resolve(__dirname, 'components');
  if (!fs.existsSync(componentsDir)) {
    console.warn('Components directory not found. Creating it...');
    fs.mkdirSync(componentsDir, { recursive: true });
    return [];
  }
  
  return fs.readdirSync(componentsDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => ({
      name: dirent.name,
      path: path.join(componentsDir, dirent.name)
    }));
};

// Configure PostCSS processing function
const processComponentStyles = async () => {
  const componentDirs = getComponentDirs();
  
  for (const dir of componentDirs) {
    const cssFiles = fs.readdirSync(dir.path)
      .filter(file => file.endsWith('.pcss.css'));
    
    if (cssFiles.length === 0) continue;
    
    // Create output directory if it doesn't exist
    const outputDir = path.join(dir.path, 'dist');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    // Combine all CSS files in the component directory
    let combinedCSS = '';
    for (const file of cssFiles) {
      const filePath = path.join(dir.path, file);
      const css = fs.readFileSync(filePath, 'utf8');
      combinedCSS += css + '\n';
    }
    
    // Process with PostCSS and TailwindCSS
    const result = await postcss([
      tailwindcss,
      autoprefixer
    ]).process(combinedCSS, {
      from: undefined,
      to: path.join(outputDir, `${dir.name}.css`)
    });
    
    // Write the processed CSS to the output file
    fs.writeFileSync(path.join(outputDir, `${dir.name}.css`), result.css);
    console.log(`Processed CSS for ${dir.name} component`);
  }
};

export default defineConfig({
  plugins: [
    {
      name: 'component-css-processor',
      buildStart() {
        // Process CSS files during build start
        processComponentStyles().catch(error => {
          console.error('Error processing component styles:', error);
        });
      },
      // For development server
      configureServer(server) {
        server.watcher.on('change', async (file) => {
          if (file.endsWith('.pcss.css') && file.includes('/components/')) {
            console.log(`CSS file changed: ${file}`);
            await processComponentStyles();
          }
        });
      }
    }
  ],
  css: {
    postcss: {
      plugins: [
        tailwindcss,
        autoprefixer
      ]
    }
  },
  build: {
    write: false,
    rollupOptions: {

      input: Object.fromEntries(
                globSync('components/**/*.pcss.css').map(file => [
                        // Generate a key based on the file path without extension
                        file.replace('.pcss.css', ''),
                        // Create a proper path to the file
                        resolve(__dirname, file)
                ])
        ),
        output: {
        	// Ensure the CSS files are generated during build
	        manualChunks: () => 'components',
        },

    }
  }
});

