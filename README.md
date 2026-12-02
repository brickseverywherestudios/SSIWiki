# Space Station Infinity Wiki

The official wiki for the Roblox game **Space Station Infinity**, built as a plain static HTML/CSS/JS site.

## Structure

- `public/`: everything in here is published as the website
  - `index.html`: home page
  - `css/style.css`: site theme and layout
  - `js/main.js`: shared behaviour (mobile menu, search)
- `wrangler.jsonc`: Cloudflare Workers config (serves `public/` as a static site)

All links use relative paths, so the site works on any domain or sub-path
(for example `ssi.brickseverywhere.com` or `brickseverywhere.com/wiki`).

## Previewing locally

Open `public/index.html` in a browser, or run a local server:

```bash
python3 -m http.server --directory public
```

## Deploying

The site is deployed with Cloudflare Workers (static assets). Cloudflare's Git
integration runs `npx wrangler deploy` on every push to `main`.
