# Uni Deck

A small, unofficial link collection for students at HTW Dresden, available at [uni-deck.de](https://uni-deck.de). It brings the most important university services together in one place with search and a local "marked links" feature.

## Technical summary

- Static site built with plain HTML, CSS and vanilla JavaScript — no build step or dependencies.
- `index.html` holds the link list, search, marking logic and main styles.
- `impressum.html` is the legal/privacy page, styled by `rechtliches.css`.
- `theme.css` and `theme.js` provide the dark/light switch; the choice is saved in `localStorage`.
- `icons/` contains logos and generated fallback icons; `scripts/` has helpers for generating icons and downloading logos.
- Deployed with GitHub Pages; `CNAME` maps the site to the custom domain.
