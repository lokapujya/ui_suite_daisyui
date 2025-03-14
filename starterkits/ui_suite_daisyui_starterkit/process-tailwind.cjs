#!/usr/bin/env node

const fs =require('fs');
const fsPromises = fs.promises;
const { glob } = require('glob');
// Import Tailwind CSS and related packages
const postcss = require('postcss');
const tailwindcssPostcss = require('@tailwindcss/postcss');
const autoprefixer = require('autoprefixer');

// Function to recursively find all *.pcss.css files in the components directory
async function findPcssCssFiles() {
  try {
    const files = await glob('components/**/*.pcss.css');
    return files;
  } catch (error) {
    console.error('Error finding .pcss.css files:', error);
    throw error;
  }
}

// Function to process CSS with Tailwind using direct API
async function processTailwindCSS(inputCSS, configOptions = {}) {
  try {
    const result = await postcss([
      tailwindcssPostcss(configOptions),
      autoprefixer
    ]).process(inputCSS, {
      from: undefined // No input file needed
    });

    return result.css;
  } catch (error) {
    console.error('Error processing CSS with Tailwind:', error);
    throw error;
  }
}

// Main function
async function main() {
  try {
    // Make sure required modules are installed
    // try {
    //   // In ESM, we can't use require.resolve
    //   // Instead, we'll check if we can import and use the modules by referencing them
    //   if (typeof glob !== 'function' || !postcss || !autoprefixer) {
    //     throw new Error('Modules not properly loaded');
    //   }
    // } catch (e) {
    //   console.log('Installing required dependencies...');
    //   execSync('npm install glob postcss @tailwindcss/postcss autoprefixer', { stdio: 'inherit' });
    // }

    const files = await findPcssCssFiles();

    console.log(`Found ${files.length} .pcss.css files to process`);

    for (const file of files) {
      try {
        console.log(`Processing ${file}...`);

        // Read the input file
        const inputContent = await fsPromises.readFile(file, 'utf8');

        // Get the output file path (same directory, but .css extension)
        const outputFile = file.replace('.pcss.css', '.css');

        // Process with Tailwind CSS using direct API
        const processedCSS = await processTailwindCSS(inputContent);

        await fsPromises.writeFile(outputFile, processedCSS);

        console.log(`Generated ${outputFile}`);
      } catch (error) {
        console.error(`Error processing ${file}:`, error);
      }
    }

    console.log('All files processed successfully!');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

// Run the main function
main();

