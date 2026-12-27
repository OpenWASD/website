# OpenWASD Website (React + TypeScript + Vite)

Marketing and interactive showcase site for **OpenWASD**, configured for static deployment on **Cloudflare Workers (Static Assets)** or **Cloudflare Pages**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Checks

```bash
npm run lint
npm run typecheck
npm run build
npm run preview
```

## Deploy to Cloudflare Workers (Workers Builds)

1. Connect the `OpenWASD/website` GitHub repository in **Cloudflare Dashboard → Workers & Pages → Create → Workers → Connect to Git**.
2. Configure **Build settings**:
   - **Root directory:** `/`
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`

`wrangler.jsonc` configures Cloudflare Workers Static Assets (`./dist` with SPA fallback), and `public/_headers` is automatically copied into `dist/`.
