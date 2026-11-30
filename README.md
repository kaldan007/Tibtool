# TibTool

Tools for handling Tibetan text, in English and Tibetan (བོད་ཡིག).

Live site: https://kaldan007.github.io/Tibtool/

## Tools

- **Syllable counter** (`syllable-counter.html`): paste text and press "Get the syllable count". A syllable ends at every tsek (་) or shad (།); a space or line break also ends one. Only pieces that contain a Tibetan letter are counted, so Latin text, digits and head marks (༄༅) are ignored.

## Project layout

- `index.html`, `syllable-counter.html`: the pages (plain HTML, no build step)
- `js/i18n.js`: every English and Tibetan string, plus the language switch (remembered per browser)
- `js/syllables.js`: the counting logic
- `css/`: styles (`tokens.css` holds colours and fonts)

## Develop

Open `index.html` through any static server, for example:

```bash
python3 -m http.server 8000
```

Run the tests:

```bash
npm test
```

GitHub Pages serves the `main` branch root.
