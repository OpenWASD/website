# OpenWASD Website

**Live Site:** https://www.openwasd.com  
**Organization:** https://github.com/OpenWASD  
**Desktop App Repo:** https://github.com/OpenWASD/openwasd

Official marketing and showcase website for **OpenWASD** — the free, open-source, cross-platform universal controller converter. Built with **React**, **TypeScript**, and **Vite**, deployed as static assets on **Cloudflare Workers**.

---

## Repository Structure

```text
website/
├── public/
│   ├── _headers              # Security & caching response headers
│   └── favicon.svg           # Site favicon
├── src/
│   ├── App.tsx               # Page router & shared toast state
│   ├── main.tsx              # React entrypoint
│   ├── index.css             # Global design tokens & styles
│   ├── data.ts               # Platform setup guides, release downloads, and FAQ data
│   ├── assets/               # Hero & showcase imagery
│   ├── components/           # Layout (Header & SiteFooter)
│   └── pages/                # HomePage & AboutPage
├── index.html                # Document shell & SEO metadata
├── tsconfig.json             # TypeScript compiler config
├── vite.config.ts            # Vite bundler config
└── wrangler.jsonc            # Cloudflare Workers Static Assets config (`./dist`)
```

---

## Local Development

Prerequisites: **Node.js 20+** and **npm**.

```bash
git clone https://github.com/OpenWASD/website.git
cd website
npm install
npm run dev
```

---

## Verification & Production Build

Run all checks locally before opening a Pull Request:

```bash
npm run lint
npm run typecheck
npm run build
npm run preview
```

---

## Deployment (Cloudflare Workers Builds)

This repository is deployed directly to `https://www.openwasd.com` using **Cloudflare Workers Static Assets**:

1. Connect **`OpenWASD/website`** in **Cloudflare Dashboard → Workers & Pages → Create → Workers → Connect to Git**.
2. Use the following build settings:
   - **Root directory:** `/`
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`

`wrangler.jsonc` serves `./dist` with SPA fallback routing, and `public/_headers` is copied into `./dist` automatically on build.

---

## Contributing

1. Branch off `main` (`git checkout -b feat/your-change`).
2. Run `npm run lint && npm run typecheck && npm run build`.
3. Open a Pull Request into `main` for review and **Squash and merge**.

---

## License

[MIT](LICENSE) — 100% free and open-source forever.
