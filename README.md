# Personal Portfolio

Portfolio of Sanjanan Krishnakumar, a business analyst and product builder. Live at https://personal-portfolio-sanjanan.vercel.app/

The home page is a patchbay: choose a business goal and cables connect the fundamentals that reach it. Each project page has its own theme.

## Run it

No build step.

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Add an article

In `index.html`, find the Articles section. Copy one `<li>` block to the top of the list and change the link, title, summary and date.

## Where things are

| Path | What it holds |
|---|---|
| `index.html`, `about.html` | Main pages |
| `work/` | One page per project |
| `css/base.css` | Colours, type, header, footer |
| `css/home.css`, `css/about.css` | Page styles |
| `css/worlds.css` | Project page structure and themes |
| `js/patchbay.js` | Goals, connections and cable simulation |
| `js/worlds.js` | Project page interactions |
| `docs/superpowers/specs/` | Design notes and style guide |
