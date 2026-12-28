# geoffery-agorku.github.io

Updated static portfolio website for GitHub Pages, optimized for Data Scientist, Applied Scientist, Machine Learning Engineer, and Geospatial AI recruiting alongside academic and TRB networking.

## Structure

- `index.html`: Hero with portrait, May 2027 availability badge, impact metric strip, core capabilities, and 4 featured case studies
- `projects.html`: Interactive category-filtered portfolio (9 case studies with explicit evidence status badges)
- `publications.html`: Filterable peer-reviewed journals (3 first-author), pending patent, vision benchmarks, federal/state reports, and one-click citation copy
- `about.html`: Hiring-focused bio, experience timeline, updated May 2027 education + Walton Entrepreneurship Certificate, and 4-quadrant technical stack
- `presentations.html`: Conference presentations (2023-2027), technical pitches, and invited talks
- `honors.html`: Fellowships, awards, 25+ peer reviews, and leadership
- `styles.css`: Responsive minimalist navy/teal/terracotta design system
- `assets/site.js`: Mobile menu, live project/publication filters, and clipboard citation copy
- `assets/images/`: Web-optimized portrait (`geoffery-portrait.jpg`), social share preview (`og-card.jpg`), and vector favicon (`favicon.svg`)
- `robots.txt` & `sitemap.xml`: Search indexing metadata

## How to Publish to GitHub Pages

1. Extract this ZIP into the root of your local `Geoffery-Agorku/geoffery-agorku.github.io` repository, replacing existing HTML, CSS, JS, and README files.
2. Confirm your updated May 2027 CV PDF is saved at `assets/documents/Geoffery_Eyram_Agorku_CV.pdf` (this ZIP includes `assets/documents/README.txt` and will not overwrite your existing PDF).
3. Preview locally by opening `index.html` in a browser (or running `python -m http.server 8000`).
4. Commit and push to `main`:
   ```bash
   git add .
   git commit -m "Upgrade portfolio for 2027 DS/ML recruiting and update 2026 publications"
   git push origin main
   ```
