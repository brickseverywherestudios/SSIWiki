# Space Station Infinity Wiki

The official wiki for the Roblox game **Space Station Infinity**, built as a plain static HTML/CSS/JS site.

## Structure

- `public/`: everything in here is published as the website
  - `index.html`: home page
  - `css/style.css`: site theme and layout
  - `js/layout.js`: adds the logo, sidebar menu, tabs and footer to every page.
    Edit the `SIDEBAR` list in this file to change the menu.
  - `pages/`: wiki articles. `pages/_template.html` is the article template.
  - `images/`: images and the logo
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

## Adding a page

1. Copy `public/pages/_template.html` to `public/pages/your-page-name.html`
   (lowercase, words separated by dashes).
2. Replace everything in `[square brackets]` and delete sections you don't need.
3. Remove the `<meta name="robots" content="noindex">` line.
4. Link to the new page from related pages (and the sidebar in `js/layout.js` if needed).
5. Commit to `main`; Cloudflare deploys it automatically.
