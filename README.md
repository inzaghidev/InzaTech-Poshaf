# INZATECH POSHAF

InzaTech Poshaf is the Next Web Platform that provides various services such as Portals, Utilities Apps, AI Apps, and Blogs.

## Features

- Portals
- Utilities Apps
- AI Apps
- Blogs

## Tech Stack

- Next.js
- React.js
- Tailwind CSS
- TypeScript

## LICENSE

This project is licensed under the terms of the MIT license.

## Development

Install dependencies and start the local Next.js server from the repository root:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Application routes live in `src/app/` and static assets live in `public/`.

## Cloudflare Workers

Preview the production build in the Cloudflare Workers runtime:

```bash
npm run preview
```

Log in to Cloudflare once with `npx wrangler login`, then build and deploy:

```bash
npm run deploy
```

The OpenNext adapter configuration is in `wrangler.jsonc`. Cloudflare bindings
for caching (such as R2) are not configured; add them only if the app needs
runtime incremental or data caching. OpenNext warns that Windows support is
limited and recommends running builds from WSL for the most reliable results.

## Another Links

Website Links :
- [Inzaghi's Sites](https://inzaghi.wuaze.com)
- [Inzaghi's Blog Aggregator](https://inzaghis-blog-aggregator.vercel.app)

Source Code Links :
- [Inzaghi's Sites](https://github.com/inzaghidev/Inzaghis-Sites)
- [Inzaghi's Blog Aggregator](https://github.com/inzaghidev/Inzaghis-Blog-Aggregator)

## COPYRIGHT

Copyright (c) 2026 Inzaghi's Dev & InzaTech Poshaf (Inzaghi Posuma)
