const fs = require('fs/promises');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');

function safeFilePath(fileName) {
  if (!fileName || typeof fileName !== 'string') {
    throw new Error('fileName is required');
  }

  const normalized = path.normalize(fileName).replace(/^([/\\])+/, '');
  const finalPath = path.join(DATA_DIR, normalized);

  if (!finalPath.startsWith(DATA_DIR)) {
    throw new Error('Invalid file path');
  }

  return finalPath;
}

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readFile(fileName) {
  const filePath = safeFilePath(fileName);
  return fs.readFile(filePath, 'utf8');
}

async function writeFile(fileName, content) {
  await ensureDataDir();
  const filePath = safeFilePath(fileName);
  await fs.writeFile(filePath, content ?? '', 'utf8');
  return `File ${fileName} was created or overwritten`;
}

async function updateFile(fileName, content) {
  await ensureDataDir();
  const filePath = safeFilePath(fileName);
  await fs.appendFile(filePath, content ?? '', 'utf8');
  return `File ${fileName} was updated`;
}

async function deleteFile(fileName) {
  const filePath = safeFilePath(fileName);
  await fs.unlink(filePath);
  return `File ${fileName} was deleted`;
}

module.exports = {
  DATA_DIR,
  readFile,
  writeFile,
  updateFile,
  deleteFile
};
