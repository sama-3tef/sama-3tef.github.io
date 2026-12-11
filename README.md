# sama-3tef.github.io

Personal portfolio of Sama Atef Elesily — one static page, HTML + CSS + a little vanilla JS, no build step.

## Structure

- `index.html` — the page and its metadata (Open Graph, JSON-LD, Google site verification)
- `css/style.css` — all styling, light and dark themes
- `js/main.js` — theme toggle, mobile menu, scroll reveal, book reader view
- `assets/images/` — her photos (`sama-*.jpg`), book covers (`books/`), mood board (`future/`)
- `assets/fonts/` — Instrument Serif, self-hosted so the page makes no outside font request (SIL Open Font License 1.1, see `OFL.txt`)

## Notes

- Every cover in "روايات بحبها" opens a reader view. Put a path in `data-pdf="assets/books/x.pdf"` on that book's button and it opens the PDF instead.
- Book covers and the mood board stay out of image search: `robots.txt` disallows those folders, the covers carry empty `alt` text, and no new image URLs were added.
- The club crests load from Wikimedia; if one fails the card falls back to a letter mark.
- Visitor count is the GoatCounter script at the bottom of `index.html`.

## Deploy

GitHub Pages serves this repository from `main`. Pushing to `main` publishes within a minute or two.
