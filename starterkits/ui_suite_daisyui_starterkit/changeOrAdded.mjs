import fs from 'node:fs';
import log from './log.mjs';
import compile from './compile.mjs';

export default (filePath) => {
  log(`'${filePath}' is being processed.`);
  // Transform the file.
  compile(filePath, function write(code) {
    const fileName = filePath.slice(0, -9);
    // Write the result to the filesystem.
    fs.writeFile(`${fileName}.css`, code, () => {
      log(`'${filePath}' is finished.`);
    });
  });
};
