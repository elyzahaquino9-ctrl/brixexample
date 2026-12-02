# NO RULES — Live Without Limits

An editorial streetwear storefront for NO RULES, featuring the original City of Choi and Don't Tell Mama collections.

## Requirements

- Node.js 20 or newer
- npm (included with Node.js)

The website is built with semantic HTML, responsive CSS, and vanilla JavaScript. It has no third-party runtime dependencies. Google Fonts load from Google Fonts when a network connection is available; local system fonts remain as fallbacks.

## Run locally

```sh
npm start
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). The port can be changed with `PORT=8080 npm start`.

On Windows, `start-site.bat` remains available as a Python HTTP-server alternative.

## Production build

```sh
npm run build
```

The validated static site is written to `dist/`. No installation step is required.

## GitHub Pages

Create a separate GitHub repository for this folder and push it to the `main` branch. The workflow at `.github/workflows/pages.yml` builds the site and publishes `dist/` using GitHub Pages. Enable GitHub Actions as the Pages deployment source in repository settings.

## Site features

- Responsive editorial homepage, cinematic campaign, and original brand imagery.
- Mobile navigation, reduced-motion support, and keyboard-accessible welcome and product dialogs.
- Product search, collection/style filters, sorting, size-based pricing, saved favorites, and a persistent inquiry bag.
- Six image-free Coming Soon tiles, matching the collection grid.
- Email order inquiries preserve product, size, and selected price; no payment integration or backend is configured.

## Project structure

```text
Raiproject/
├── assets/                 # Original campaign, apparel, and customer photography
│   └── css/site.css        # Shared responsive art direction and components
├── .github/workflows/      # GitHub Pages deployment
├── build.mjs               # Asset-checked static production build
├── index.html              # Brand homepage and campaign
├── products.html           # Searchable catalog and inquiry bag
├── package.json            # Dependency-free development/build commands
└── server.mjs              # Local static preview server
```
