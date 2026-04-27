const { writeFile, deleteFile } = require('./src/fileService');

async function main() {
  try {
    await writeFile('temporary.txt', 'This file will be deleted\n');
    const message = await deleteFile('temporary.txt');
    console.log(message);
  } catch (error) {
    console.error('Delete error:', error.message);
  }
}

main();
