#!/usr/bin/env node

import { promises as fsPromises } from 'fs';
import { glob } from 'glob';
import postcss from 'postcss';
import postCssConfig from '../../postcss.config.mjs';
import pino from 'pino';
import { config } from '../../daisyui.mjs';

// Create logger with pino
const logger = pino({
  transport: {
    target: 'pino-pretty', // Better terminal formatting
    options: { colorize: true }
  }
});

// Function to find all specified CSS files based on glob patterns
async function findCssFiles() {
  try {
    let files = [];
    for (const pattern of config.css) {
      const foundFiles = await glob(pattern);
      files.push(...foundFiles);
    }
    return files;
  } catch (error) {
    logger.error('Error finding CSS files:', error);
    throw error;
  }
}

// Function to process CSS with Tailwind
export async function processFile(sourceFile) {
  const targetFile = sourceFile.replace('.pcss.css', '.css');
  try {
    // Read the input file
    const sourceContent = await fsPromises.readFile(sourceFile, 'utf8');

    const output = await postcss(postCssConfig.plugins).process(sourceContent, {
      from: sourceFile,
      to: targetFile
    });
    await fsPromises.writeFile(targetFile, output.css);
    logger.info(`Processed: ${targetFile}`);
  } catch (error) {
    console.log(error);
    logger.error('Error processing CSS with Tailwind:', error);
    throw error;
  }
}

// Main function
export async function main() {
  try {
    const errors = [];
    const files = await findCssFiles();
    if (files.length === 0) {
      logger.info('No CSS files found.');
      return;
    }
    logger.info(`Found ${files.length} CSS files.`);

    await Promise.all(files.map(async (sourceFile) => {
      try {


        // Process CSS with Tailwind
        await processFile(sourceFile);


      } catch (error) {
        errors.push(error)
        logger.error(`Error processing ${sourceFile}:`, error);
      }
    }));

    logger.info('All files processed successfully! 🎉');
  } catch (error) {
    logger.fatal('Error:', error);

    process.exit(1);
  }
}
