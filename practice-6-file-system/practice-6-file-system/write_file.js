const { writeFile } = require('./src/fileService');

async function main() {
  try {
    const message = await writeFile('created.txt', 'Created by Node.js fs.writeFile\n');
    console.log(message);
  } catch (error) {
    console.error('Write error:', error.message);
  }
}

main();
