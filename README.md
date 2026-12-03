# Smoke Haus 313 site

Static site for Smoke Haus 313, a smoke shop in Livonia, Michigan. Plain HTML, CSS and JS, no build step. Deployed on Vercel from the `main` branch of this repo.

The look is a back-room shop at night: grainy near-black, square edges, hairline rules, Anton condensed caps with IBM Plex Mono labels. Lime from the logo is the one accent. Home has the logo redrawn as an animated SVG house (its windows light up while the shop is open). Hours hangs a drawn neon OPEN sign that only switches on while the shop is open.

## Files

- `index.html` (Home), `shop.html` (Shop), `hours.html` (Hours + Instagram + finding us), `interview.html` (the interview Google Form, embedded; Google makes people sign in before sending)
- `styles.css`: all styling and animations
- `app.js`: hours and open/closed status, age check, motion pause button, scroll reveals, Shopify loader
- `vercel.json`: clean URLs (`/shop`, `/hours`) and redirects from old URLs (`/shelves`, `/contact`, `/pull-up`)
- `assets/logo.webp`: logo used on the pages (`logo.png` is the original)
- `assets/favicon.png`: 64px tab icon

## Editing hours

Hours live in one place: the `HOURS` list at the top of `app.js` (24-hour, Eastern time). The Hours table, the "Today" facts row, the open/closed lines and the neon OPEN sign all read it.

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
