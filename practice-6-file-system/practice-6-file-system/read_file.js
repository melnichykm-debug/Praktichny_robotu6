const { readFile } = require('./src/fileService');

async function main() {
  try {
    const content = await readFile('example.txt');
    console.log(content);
  } catch (error) {
    console.error('Read error:', error.message);
  }
}

main();
