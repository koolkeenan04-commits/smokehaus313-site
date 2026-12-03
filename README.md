# Smoke Haus 313 site

Static site for Smoke Haus 313, a smoke shop in Detroit. Plain HTML, CSS and JS, no build step. Deployed on Vercel from the `main` branch of this repo.

The look is built off the logo: charcoal ground, lime/teal lettering, the red house redrawn in SVG (its windows light up while the shop is open), neon smoke wisps, and the green "313" highway plate.

## Files

- `index.html` (Home), `shop.html` (Shop), `hours.html` (Hours + Instagram + finding us), `interview.html` (the interview Google Form, embedded; Google makes people sign in before sending)
- `styles.css`: all styling and animations
- `app.js`: hours and open/closed status, age check, smoke pause button, scroll reveals, Shopify loader
- `vercel.json`: clean URLs (`/shop`, `/hours`) and redirects from old URLs (`/shelves`, `/contact`, `/pull-up`)
- `assets/logo.webp`: logo used on the pages (`logo.png` is the original)
- `assets/favicon.png`: 64px tab icon

## Editing hours

Hours live in one place: the `HOURS` list at the top of `app.js` (24-hour, Detroit time). The Hours table, the "Today" card, the open/closed lines, the lit windows and the neon sign all read it.

## Still needed before launch

- Street address and a map link (replace the "Finding us" paragraph)
- Phone number, if the shop wants calls
- Check the "On the shelves" categories against what the shop really stocks
- Real photos of the storefront and shelves
- A custom domain in Vercel

## Turning on the Shopify product board

The board is hidden until it works. Make the `smokehaus-313-shop` collection available to the Storefront API on `qb031j-sr.myshopify.com`, then set `data-shopify-enabled="true"` on the `#in-stock` section in `shop.html`. The section appears above the shelves on its own.

## Local preview

```powershell
npx serve -l 5313
```

Then open http://localhost:5313.
