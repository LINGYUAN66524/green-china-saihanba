# Green China Gallery — Saihanba (塞罕坝)

A bilingual interactive digital exhibit created for **Green China Gallery: Chinese Solutions to Global Environmental Challenges**.

**English is the primary language.** The exhibit opens in English, and visitors can switch to Simplified Chinese at any time with the **EN / 中文** control in the header. The language choice is remembered on the visitor's device.

## 中英双语展览

本展览以**英语为主要语言**，默认以英文呈现；点击页眉的 **EN / 中文** 按钮即可切换到简体中文。界面文案、交互提示、时间线、数据卡片及无障碍标签均已双语化，切换语言时当前浏览状态（对比滑块、风障模拟、年代页签、数据模式）会被保留。

## Project Structure / 项目结构
- `index.html` — Semantic, accessible exhibit page with English-first bilingual annotations.
- `styles.css` — *Editorial Topographic Archive* design system (Deep Canopy Pine, Warm Archival Parchment, Ochre Steppe Gold) with responsive layout and dedicated Chinese typography.
- `i18n.js` — Complete English and Simplified Chinese copy for the interface, timeline, wind simulation, and impact data.
- `app.js` — Bilingual language switch, before/after slider, wind-barrier cross-section simulator, historical field-logbook timeline, verified-data/equivalents switcher, scroll animations, and opt-in Web Audio forest wind ambience.
- `assets/` — Four custom documentary-style visual reconstructions (`hero-forest.jpg`, `before-1962.jpg`, `after-today.jpg`, `watchtower.jpg`).

## Local Preview / 本地预览
Open `index.html` directly in a browser, or serve the folder locally:

```powershell
python -m http.server 8080 -d "d:\肥鱼之家\green-china-saihanba"
```

Then visit `http://localhost:8080`.

## Deployment / 部署
This is a pure static site with no build step. The repository is ready for GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root). Because it uses relative asset paths, it also works from any subdirectory or static host such as Cloudflare Pages or Vercel.
