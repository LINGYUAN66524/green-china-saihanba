# Green China Gallery — Saihanba (塞罕坝)

An interactive English digital exhibit created for **Green China Gallery: Chinese Solutions to Global Environmental Challenges**.

## Project Structure
- `index.html` — Semantic, accessible exhibit page covering the Challenge, China's Approach, Key Impacts, and Global Relevance.
- `styles.css` — *Editorial Topographic Archive* design system (Deep Canopy Pine, Warm Archival Parchment, Ochre Steppe Gold, responsive layout).
- `app.js` — Interactive before/after slider, wind-barrier cross-section simulator, historical field-logbook timeline, verified-data/equivalents switcher, scroll animations, and opt-in Web Audio forest wind ambience.
- `assets/` — Four custom documentary-style visual reconstructions (`hero-forest.jpg`, `before-1962.jpg`, `after-today.jpg`, `watchtower.jpg`).

## Local Preview
Open `index.html` directly in a browser, or serve the folder locally:

```powershell
python -m http.server 8080 -d "d:\肥鱼之家\green-china-saihanba"
```

Then visit `http://localhost:8080`.

## Free Public Hosting Options
Because this is a pure static site with zero build step, you can publish it in under a minute:
- **Netlify Drop**: Drag the `green-china-saihanba` folder onto https://app.netlify.com/drop.
- **GitHub Pages**: Push the folder to a repository and enable Pages from the `main` branch.
- **Cloudflare Pages / Vercel**: Deploy directly as a static folder.
