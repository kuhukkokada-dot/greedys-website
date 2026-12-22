# Greedy's Cafe & Bakehouse website

A demo website for Greedy's Cafe & Bakehouse (Vasant Kunj, Dwarka and Gurgaon). It is a plain HTML, CSS and JavaScript site: no build step, no framework.

## What's in it

- **Home**: the logo intro, a 3D walk into the cafe, the full menu, the What's new scene and a guest review.
- **About**: the story, a day at Greedy's and the photo wall.
- **Menu**: Beverages, Food and Bakehouse, each item on its own screen.
- **What's new**: the current launch. Right now it is Christmas: Santa's sleigh carrying the Christmas treats, which you can drag and tap.
- **Favourites, Find us, Reviews.**
- **Demo ordering**: the "Your table" cart, accounts, addresses, delivery check, checkout, simulated payments, order tracking with a demo map, and a staff screen (passcode 2468).

## Demo data

Ordering is a demonstration. Branches, delivery areas, fees, GST, Bakehouse prices and payments are placeholders in `order-config.js`. Accounts and orders are stored only in the visitor's browser. No real payment is ever taken.

## Run it locally

Serve the folder with any static server, for example:

```
python -m http.server 8000
```

then open http://localhost:8000.

## Main files

| File | What it does |
| --- | --- |
| `index.html`, `app.js`, `style.css` | Page shell, router and shared styles |
| `bar.css` | The top bar |
| `menu.js`, `drinks.js`, `food.js`, `bake.js`, `data.js` | Menu data and the menu screens |
| `table.js` | The "Your table" cart |
| `order-config.js`, `order.js`, `shop.js`, `map.js` | Demo ordering, accounts, tracking and the staff screen |
| `christmas-art.js`, `christmas.js` | The What's new page |
| `about.js`, `scene.js`, `intro.js`, `cursor.js` | About page, 3D cafe, logo intro, coffee-cup cursor |
