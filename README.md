# TREKSNP

**Explore, Discover, and Trek Nepal's Beauty.**

TREKSNP is a static website that helps travellers plan trekking adventures in Nepal. It covers popular routes like Everest Base Camp and Annapurna Base Camp, along with lesser-known treks to remote villages and lakes. Each trek has an overview, key facts, a route guide, videos and a photo gallery.

## Features

- **Discover page:** browse all treks as cards, with *Load More* / *Show Less*.
- **Trek pages:** for each trek:
  - an overview;
  - key details (destination, budget, duration, location, region, distance);
  - an embedded YouTube video;
  - a day-by-day route guide with a map;
  - a photo gallery.
- **Gallery:** a photo grid of Nepal's landscapes.
- **About and Contact pages.**
- **Responsive design:** layouts adapt to desktop, tablet and mobile.
- **Scroll animations:** powered by [ScrollReveal](https://scrollrevealjs.org/).

## Treks

| Trek | Page |
| --- | --- |
| Annapurna Base Camp | [annapurna-base-camp.html](pages/treks/annapurna-base-camp.html) |
| Dolpo | [dolpo.html](pages/treks/dolpo.html) |
| Everest Base Camp | [everest-base-camp.html](pages/treks/everest-base-camp.html) |
| Gokyo Lakes | [gokyo-lakes.html](pages/treks/gokyo-lakes.html) |
| Gosaikunda | [gosaikunda.html](pages/treks/gosaikunda.html) |
| Kanchenjunga Base Camp | [kanchenjunga-base-camp.html](pages/treks/kanchenjunga-base-camp.html) |
| Khaptad National Park | [khaptad-national-park.html](pages/treks/khaptad-national-park.html) |
| Khumai Dada | [khumai-dada.html](pages/treks/khumai-dada.html) |
| Kuri Village | [kuri-village.html](pages/treks/kuri-village.html) |
| Langtang Valley | [langtang-valley.html](pages/treks/langtang-valley.html) |
| Manaslu Circuit | [manaslu-circuit.html](pages/treks/manaslu-circuit.html) |
| Mardi Himal | [mardi-himal.html](pages/treks/mardi-himal.html) |
| Panch Pokhari | [panch-pokhari.html](pages/treks/panch-pokhari.html) |
| Poon Hill | [poon-hill.html](pages/treks/poon-hill.html) |
| Rara Lake | [rara-lake.html](pages/treks/rara-lake.html) |
| Shey Phoksundo Lake | [shey-phoksundo-lake.html](pages/treks/shey-phoksundo-lake.html) |
| Tilicho Lake | [tilicho-lake.html](pages/treks/tilicho-lake.html) |
| Upper Mustang | [upper-mustang.html](pages/treks/upper-mustang.html) |

## Built with

- HTML5 and CSS3 (Flexbox, Grid, custom properties, media queries)
- Vanilla JavaScript
- [ScrollReveal](https://scrollrevealjs.org/) for scroll animations
- [Remix Icon](https://remixicon.com/) for icons

There is no framework and no build step.

## Getting started

1. Clone the repository:
   ```bash
   git clone https://github.com/Shorupar/TreksNP.git
   cd TreksNP
   ```
2. Open `index.html` in a browser.

   Or serve the folder locally, for example with the VS Code **Live Server** extension or:
   ```bash
   npx serve .
   ```

An internet connection is needed for the icons, animations and embedded videos, which load from CDNs and YouTube.

## Project structure

```
TreksNP/
├── index.html                    # Home page
├── README.md
│
├── pages/
│   ├── about.html
│   ├── contact.html
│   ├── discover.html             # All treks, with Load More / Show Less
│   ├── gallery.html
│   ├── search.html
│   └── treks/                    # One page per trek (18)
│       ├── annapurna-base-camp.html
│       ├── everest-base-camp.html
│       └── ...
│
└── assets/
    ├── css/
    │   ├── home.css              # index.html
    │   ├── about.css
    │   ├── contact.css
    │   ├── discover.css
    │   ├── gallery.css
    │   ├── search.css
    │   └── trek.css              # Shared by all trek pages
    │
    ├── js/
    │   ├── home.js               # index.html
    │   ├── about.js
    │   ├── discover.js
    │   ├── gallery.js
    │   └── trek.js               # Shared by all trek pages
    │
    └── images/
        ├── shared/               # Used on more than one page (21)
        ├── gallery/              # Gallery page photos (46)
        ├── treks/                # One folder per trek, named like its page (18)
        │   ├── annapurna-base-camp/
        │   ├── everest-base-camp/
        │   └── ...
        └── unused/               # Not used by any page; review before deleting (31)
```

| Page | Stylesheet | Script |
| --- | --- | --- |
| `index.html` | `home.css` | `home.js` |
| `pages/about.html` | `about.css` | `about.js` |
| `pages/contact.html` | `contact.css` | none |
| `pages/discover.html` | `discover.css` | `discover.js` |
| `pages/gallery.html` | `gallery.css` | `gallery.js` |
| `pages/search.html` | `search.css` | none |
| `pages/treks/*.html` | `trek.css` | `trek.js` |

## Adding a trek

1. Copy an existing page in `pages/treks/` and name it in lowercase-hyphenated form, for example `annapurna-circuit.html`.
2. Put its images in `assets/images/treks/<trek-name>/`.
3. Set the header image on the page's `<header>` tag:
   ```html
   <header id="home" style="--hero-image: url('../../assets/images/treks/<trek-name>/<image>')">
   ```
4. Update the overview, details, route guide, videos and gallery.
5. Add a card for it in `pages/discover.html`, and a row to the table above.

## Conventions

- **File names:** lowercase and hyphenated (`rara-lake.html`, `home.css`). No spaces.
- **Paths:** relative, so the site works when opened from disk and when hosted (for example on GitHub Pages).
- **Shared styles:** all trek pages share `assets/css/trek.css`. Change it once and every trek page updates.

## License

© 2024 TREKSNP. All rights reserved.
