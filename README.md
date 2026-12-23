# PintCalc

Calculate exact DOE 2019 dehumidifier pint capacity (pints/day & L/day), pre-2019 label equivalents, <65°F frost alerts, and AHAM CADR air purifier sizing locally in your browser.

**Live Web App:** [https://pintcalc.com/](https://pintcalc.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://pintcalc.com/mcp` (server card: `https://pintcalc.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://pintcalc.com/
