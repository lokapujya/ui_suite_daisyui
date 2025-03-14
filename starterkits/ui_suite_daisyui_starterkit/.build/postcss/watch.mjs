#!/usr/bin/env node

import chokidar from 'chokidar';
import { main, processFile  } from './process.mjs';
import { config } from '../../daisyui.mjs';

main();
chokidar.watch(config.css).on('change', (path) => {
  processFile(path);
});
