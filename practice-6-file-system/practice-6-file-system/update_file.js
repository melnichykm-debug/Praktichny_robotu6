const { updateFile } = require('./src/fileService');

async function main() {
  try {
    const message = await updateFile('example.txt', '\nUpdated by Node.js fs.appendFile');
    console.log(message);
  } catch (error) {
    console.error('Update error:', error.message);
  }
}

main();
