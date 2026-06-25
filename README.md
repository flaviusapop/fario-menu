# Fario — Menu Website

A mobile-first online menu for **Fario Restaurant** (Bunești, jud. Cluj).
Static site — plain HTML/CSS/JS, no build step, no backend.

## Features
- Single-column, scroll-the-whole-thing menu (28 categories, 272 items)
- Sticky **category slider** (swipe/drag) with scroll-spy highlighting
- **RO / EN** language toggle (top-right), persisted in `localStorage`; also `?lang=ro|en`
- **Tap-to-reveal allergen names** on each dish
- Allergen legend, contact/hours footer, scroll-to-top

## Run locally
Open `index.html`, or serve the folder:
```
python -m http.server
```

Live demo: GitHub Pages (see repo settings → Pages).
