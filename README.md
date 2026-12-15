# WeCode Parts

An online shop for engineering parts by Zidan Sharif, under the WeCode brand. Separate from the [WeCode study app](https://zidansharif.github.io/wecode-site/).

- Vite + React + TypeScript, hash routing, relative asset base (works on GitHub Pages subpaths)
- 30 products in 6 categories (Electronics, Sensors, Motors & Motion, Mechanical, Tools, Project Kits)
- Cart saved in localStorage, no real payments. Checkout sends a pre-order summary by email (mailto) or WhatsApp.
- All prices are sample prices (AED).

## Develop

    npm install
    npm run dev
    npm run build   # outputs dist/

The built site is published from the gh-pages branch.
