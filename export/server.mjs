// Tiny static file server (no dependencies) used by both preview and export.
//   node export/server.mjs        -> preview at http://127.0.0.1:5173/
// Supports HTTP Range (audio seeking) and a WebSocket upgrade hook the exporter uses to receive frames.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.css': 'text/css; charset=utf-8', '.wav': 'audio/wav', '.flac': 'audio/flac', '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2', '.png': 'image/png', '.mp4': 'video/mp4', '.lrc': 'text/plain; charset=utf-8',
};

// Only the files needed to draw the film are reachable over HTTP. No directory
// listing, working tree metadata, stems or output directories are served.
const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'config.json'), 'utf8'));
const tracks = ['audio', 'lead', 'vocals', 'mp3'];
const audioPaths = tracks.map(key => '/' + config.paths[key]);
const available = () => tracks.filter(key => onDisk('/' + config.paths[key]));
const allowed = [
  /^\/(index\.html|config\.json)$/,
  /^\/src\/(engine\/)?[\w-]+\.js$/,
  /^\/astra\/mv\/[\w-]+\.(mjs|json)$/,
  /^\/astra\/mv\/ink\/[\w-]+\.png$/,
  /^\/assets\/character\/f_reach\.png$/,
  /^\/node_modules\/@fontsource\/[\w-]+\/(files\/)?[\w.-]+\.(css|woff2?)$/,
];
const realRoot = fs.realpathSync(ROOT);
function onDisk(rel) {
  try {
    const real = fs.realpathSync(path.resolve(ROOT, '.' + rel));
    return real.startsWith(realRoot + path.sep) && fs.statSync(real).isFile() ? real : null;
  } catch { return null; }
}

function serveFile(req, res) {
  if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405).end();
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, 'http://local').pathname); }
  catch { return res.writeHead(400).end(); }
  if (rel === '/') rel = '/index.html';
  if (rel === '/favicon.ico') return res.writeHead(204).end();
  if (!audioPaths.includes(rel) && !allowed.some(rule => rule.test(rel))) return res.writeHead(404).end();
  if (rel === '/config.json') {
    const availableTracks = available();
    const cfg = { ...config, availableTracks, previewAudio: availableTracks.length > 0 };
    const buf = Buffer.from(JSON.stringify(cfg));
    res.writeHead(200, { 'Content-Type': MIME['.json'], 'Cache-Control': 'no-store', 'Content-Length': buf.length });
    return res.end(req.method === 'HEAD' ? undefined : buf);
  }
  const file = onDisk(rel);
  if (!file) return res.writeHead(404).end();
  const size = fs.statSync(file).size;
  const headers = { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream',
    'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
  let start = 0, end = size - 1;
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  if (range) {
    start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    if (range[1] && range[2]) end = Math.min(end, Number(range[2]));
    if (start > end) return res.writeHead(416, { 'Content-Range': 'bytes */' + size }).end();
    headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + size;
  }
  res.writeHead(range ? 206 : 200, { ...headers, 'Content-Length': end - start + 1 });
  if (req.method === 'HEAD' || size === 0) return res.end();
  const stream = fs.createReadStream(file, { start, end });
  stream.on('error', err => res.destroy(err));
  res.on('close', () => stream.destroy());
  stream.pipe(res);
}

/** Start the server. `onUpgrade(req, socket)` handles the exporter's frame WebSocket. Tries following ports if busy. */
export function startServer({ port = 5173, onUpgrade = null } = {}) {
  return new Promise((resolve, reject) => {
    const server = http.createServer(serveFile);
    server.on('upgrade', (req, socket) => (onUpgrade ? onUpgrade(req, socket) : socket.destroy()));
    let tries = 0;
    server.on('error', (e) => {
      if (e.code === 'EADDRINUSE' && tries++ < 20) server.listen(++port, '127.0.0.1');
      else reject(e);
    });
    server.on('listening', () => resolve({ server, port: server.address().port, url: `http://127.0.0.1:${server.address().port}` }));
    server.listen(port, '127.0.0.1');
  });
}

// ---- run directly: preview server -------------------------------------------------
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { url } = await startServer({ port: +process.env.PORT || 5173 });
  console.log('world.ask(me)  /  ' + url + '/    (Ctrl+C to stop)');
  console.log(available().length ? 'Local mix • choose a track in the player' : 'Playing on a silent clock.');
}
