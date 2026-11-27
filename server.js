const http = require('http');
const { parse } = require('url');
const next = require('next');

process.env.NEXT_TELEMETRY_DISABLED = '1';

const dev = process.env.NODE_ENV !== 'production';
const hostname = '0.0.0.0';
const port = parseInt(process.env.PORT || '3000', 10);

const app = next({ dev, hostname, port, dir: __dirname });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  http.createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error handling request:', req.url, err);
      if (!res.headersSent) {
        res.statusCode = 500;
        res.end('Internal Server Error');
      }
    }
  }).listen(port, hostname, () => {
    console.log(`\n======================================================`);
    console.log(`   🏥 DRA PHARMACEUTICAL (Starzac Formulation)`);
    console.log(`   🌐 Server running at: http://localhost:${port}`);
    console.log(`   🛡️ Admin Portal at:    http://localhost:${port}/admin`);
    console.log(`   🔑 Default Admin PIN:  dra2026`);
    console.log(`======================================================\n`);
  });
}).catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
