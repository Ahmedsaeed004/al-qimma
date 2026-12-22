# Al Qimma — corporate website for a soap and detergents manufacturer

A five-page static website built for a real client: an Egyptian soap and detergents manufacturer. Arabic-first and RTL, with a product catalogue, the manufacturing story and a contact flow that hands the visitor over to WhatsApp.

**Live:** https://alqimma-eg.github.io/al-qimma/ — the production site, hosted from the client's own GitHub account. This repository is the development copy.

![Al Qimma home page](docs/screenshot.jpg)

## Pages

| File | Page |
|---|---|
| `index.html` | home: hero, brand promise, product highlights |
| `about.html` | about the factory |
| `products.html` | product catalogue with category filters and a product modal |
| `manufacturing.html` | production stages and quality |
| `contact.html` | contact details and a contact form |

## Stack

HTML5, CSS3 (custom properties, grid, no framework) and vanilla JavaScript, deployed on GitHub Pages. No backend, no build step, no dependencies.

JavaScript handles the mobile menu, the product filter and modal, scroll reveals and counters, and the contact form. The site is static: the form composes the message in the visitor's mail client, and the floating button opens WhatsApp.

## Run it locally

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Structure

```
index.html / about.html / products.html / manufacturing.html / contact.html
css/style.css         layout and components
css/responsive.css    breakpoints
css/animations.css    reveal and counter animations
js/main.js            menu, form, back to top
js/animations.js      scroll reveal and counters
js/products.js        product data, filters, modal
assets/images/        photography, logo and product art
robots.txt, sitemap.xml
```

## Design notes

- Arabic-first and RTL, one accent colour on warm neutrals, Arabic display type paired with a Latin serif for headings.
- Not a shop: no prices, no cart, no checkout. The buying path is a conversation on WhatsApp.
- Product cards fall back to inline SVG art when a product photo is missing, so the grid never breaks while photography is being replaced.

## Notes

- Delivered to the client; the site now lives in the client's own repository and this repo is kept as the development snapshot.
- Contact details on the page belong to the client and are edited by the client, not here.
