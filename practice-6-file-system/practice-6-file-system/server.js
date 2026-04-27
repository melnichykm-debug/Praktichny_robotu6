const http = require('http');
const { readFile, writeFile, updateFile, deleteFile } = require('./src/fileService');
const { sendText, sendJson, readBody } = require('./src/httpUtils');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const fileName = url.searchParams.get('fileName');

  try {
    if (req.method === 'GET' && url.pathname === '/') {
      return sendText(res, 200, 'Practice 6: Node.js file system server is running');
    }

    // 6.1 Read file
    if (req.method === 'GET' && url.pathname === '/read') {
      const content = await readFile(fileName);
      return sendText(res, 200, content);
    }

    // 6.2 Write file
    if (req.method === 'POST' && url.pathname === '/write') {
      const body = await readBody(req);
      const message = await writeFile(fileName, body);
      return sendJson(res, 201, { status: 'ok', message });
    }

    // 6.3 Update file
    if ((req.method === 'PUT' || req.method === 'PATCH') && url.pathname === '/update') {
      const body = await readBody(req);
      const message = await updateFile(fileName, body);
      return sendJson(res, 200, { status: 'ok', message });
    }

    // 6.4 Delete file
    if (req.method === 'DELETE' && url.pathname === '/delete') {
      const message = await deleteFile(fileName);
      return sendJson(res, 200, { status: 'ok', message });
    }

    return sendJson(res, 404, { status: 'error', message: 'Route not found' });
  } catch (error) {
    if (error.code === 'ENOENT') {
      return sendJson(res, 404, { status: 'error', message: 'File not found' });
    }

    if (error.message === 'fileName is required' || error.message === 'Invalid file path') {
      return sendJson(res, 400, { status: 'error', message: error.message });
    }

    return sendJson(res, 500, { status: 'error', message: 'Internal server error' });
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://127.0.0.1:${PORT}`);
});
