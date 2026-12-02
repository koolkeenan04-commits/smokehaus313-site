# Smoke Haus 313 site

One-page static site for Smoke Haus 313, a smoke shop in Detroit. Plain HTML, CSS and JS, no build step. Deployed on Vercel from the `main` branch of this repo.

## Files

- `index.html`: the whole site (age check, hero, shelves, hours, finding us, hidden Shopify board)
- `styles.css`: all styling
- `app.js`: age check, live open/closed status, Shopify loader
- `vercel.json`: clean URLs and redirects from the old multi-page URLs (`/shelves`, `/hours`, `/contact`, `/pull-up`, `/shop`)
- `assets/logo.webp`: logo used on the page (`logo.png` is the original)
- `assets/favicon.png`: 64px tab icon

## Editing hours

Hours live in one place: the `<tr data-day>` rows in the Hours table in `index.html`. Change the visible text and the `data-open` / `data-close` values (24-hour, Detroit time). The open/closed line reads those values.

## Still needed before launch

- Street address and a map link (replace the "Finding us" paragraph)
- Phone number, if the shop wants calls
- Check the "On the shelves" categories against what the shop really stocks
- Real photos of the storefront and shelves
- A custom domain in Vercel

## Turning on the Shopify product board

The board is hidden until it works. Make the `smokehaus-313-shop` collection available to the Storefront API on `qb031j-sr.myshopify.com`, then set `data-shopify-enabled="true"` on the `#shop` section. The section and the "Shop" nav link appear on their own.

## Local preview

```powershell
python -m http.server 5313
```

Then open http://localhost:5313.
