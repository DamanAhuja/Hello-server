const http = require('http');
let visits = 0;
const page = (body) => `<!doctype html><html><head><meta charset="utf-8"><title>Hello server</title>
<style>body{font:16px sans-serif;background:#111;color:#eee;padding:16px} a{color:#bd5}</style></head><body>${body}</body></html>`;
http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/') {
    visits++;
    res.writeHead(200, {'Content-Type': 'text/html', 'Set-Cookie': 'seen=yes; Path=/'});
    return res.end(page(`<h2>Hello from Node ${process.version}</h2>
<p>Visits: ${visits} · prefix ${process.env.OLIVE_PREFIX}</p>
<p><img src="/logo.svg" width="40" alt="logo"> <a href="/about">About (absolute link)</a> · <a href="/old">Old (redirect)</a></p>
<p id="t">fetch: waiting</p>
<form method="post" action="/api/echo"><input name="msg" value="hi"><button>POST</button></form>
<script>fetch('/api/time').then(r=>r.json()).then(j=>document.getElementById('t').textContent='fetch ok: '+j.time+' cookie '+j.cookie)</script>`));
  }
  if (url.pathname === '/about') { res.writeHead(200, {'Content-Type': 'text/html'}); return res.end(page('<h2>About page</h2><a href="/">Home</a>')); }
  if (url.pathname === '/old') { res.writeHead(302, {Location: '/about'}); return res.end(); }
  if (url.pathname === '/logo.svg') { res.writeHead(200, {'Content-Type': 'image/svg+xml'}); return res.end('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="5" fill="olive"/></svg>'); }
  if (url.pathname === '/api/time') { res.writeHead(200, {'Content-Type': 'application/json'}); return res.end(JSON.stringify({time: new Date().toISOString().slice(11,19), cookie: req.headers.cookie || 'none'})); }
  if (url.pathname === '/api/echo' && req.method === 'POST') { let b=''; req.on('data', c => b += c); req.on('end', () => { res.writeHead(200, {'Content-Type': 'text/html'}); res.end(page('<h2>POST got: ' + b + '</h2><a href="/">Home</a>')); }); return; }
  res.writeHead(404); res.end('not found');
}).listen(process.env.PORT, () => console.log('listening on ' + process.env.PORT));
