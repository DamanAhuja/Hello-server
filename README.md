# Hello Server

A tiny Node.js web server (no packages): a home page with a visit counter, an About page, a redirect, an
image, a live clock fetched from `/api/time`, and a form that POSTs to `/api/echo`.

- **On desktop:** `PORT=3000 node server.js`, then open http://localhost:3000.

**Tests in Olive:** a **server project** (`olive.json` says `"start": "node server.js"`). The runner starts it in
its own container when the card is opened, shows *Starting…* for a few seconds, and stops it after 10 idle
minutes. Every link uses absolute paths (`/about`, `/api/time`), which the runner maps to `/p/<id>/...`:
the About link, the Old (redirect) link, the clock ("fetch ok") and the POST form should all work. In the feed
the card shows a ▶ placeholder and starts nothing.
