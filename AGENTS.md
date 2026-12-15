# AGENTS.md — AI & Developer Guide for `minhleonardo.github.io`

> **Project:** Personal Academic Portfolio for Le Van Minh (Minh Le) — AI & Robotics Researcher at VinRobotics & HUST.  
> **Repository Root:** `D:\trap\magic_lab\website\minhleonardo.github.io`  
> **Deployment Target:** GitHub Pages (`https://minhleonardo.github.io/`, branch `main`).

---

## 1. Project Overview & Philosophy

This repository contains the source code for the personal academic homepage of **Le Van Minh (Minh Le)**.
The website design is inspired by [Marcel Torne](https://marceltorne.github.io/), upgraded with a clean modern aesthetic, responsive CSS Grid / Flexbox architecture, and a dual-theme system (Sun / Moon).

### Core Goals
- **Minimalist Academic Aesthetic:** High readability, clean typography, spacious layout, and subtle interactive micro-interactions.
- **Single Source of Truth:** Publications and social links are managed centrally to eliminate duplicate edits across HTML pages.
- **Zero Heavy Frameworks:** Pure static HTML5, modern vanilla CSS3 (CSS variables + Grid/Flexbox), and lightweight Vanilla JavaScript. No bundler or build steps required.
- **Strictly Responsive:** Seamless rendering on Mobile (<= 640px), Tablet (<= 960px), and Desktop (> 960px).

---

## 2. Directory Structure

```text
minhleonardo.github.io/
├── AGENTS.md                 # This file (instructions for agents and developers)
├── text.md                   # Master content document (bilingual notes, ground truth text)
├── index.html                # Main landing page (Header, Bio switcher, News, Awards, Portrait)
├── publications.html         # Research page & SINGLE SOURCE OF TRUTH for publication cards
├── contact.html              # Contact details & academic affiliation
├── .gitignore                # Git ignore rules
└── static/
    ├── css/
    │   ├── style.css         # Master stylesheet (theme tokens, components, responsive layout)
    │   ├── bulma.min.css     # Legacy / vendor utility (prefer native style.css rules)
    │   └── fontawesome.all.min.css # FontAwesome icons
    ├── js/
    │   ├── main.js           # Theme toggle, tab switcher, pub fetcher, BibTeX copy
    │   ├── bottombar.js      # Web Component <bottom-bar> & centralized social links
    │   └── fontawesome.all.min.js # FontAwesome JS
    └── images/               # Portraits, avatar cutouts, publication figures, icons
        ├── avatar.png        # Default desktop sticky portrait
        ├── robogaze.png      # Publication teaser figure
        ├── croco.png         # Publication / workshop figure
        └── solid_w.png       # Publication teaser figure
```

---

## 3. Architecture & Key Patterns

### 3.1. Single Source of Truth for Publications
- **Rule:** **DO NOT** duplicate publication cards directly into `index.html`.
- **Mechanism:**
  - `publications.html` defines all publication `<article class="project-card">` elements.
  - `index.html` contains an empty placeholder:
    ```html
    <section id="publications" class="content-section" data-src="publications.html">
      <!-- Dynamically populated by static/js/main.js -->
    </section>
    ```
  - When `index.html` loads, `main.js` fetches `publications.html`, extracts `.publications-wrapper`, removes standalone elements (`.site-credit`), injects the cards, and attaches filter and BibTeX event listeners via `initPublications()`.
  - When working on local files, **always run an HTTP server** (see section 4) because `fetch()` is blocked on `file:///` URLs due to browser CORS security.

### 3.2. Centralized Social Links
- All floating social icons (LinkedIn, GitHub, X/Twitter, Email, Google Scholar) are rendered via a custom HTML Web Component: `<bottom-bar></bottom-bar>`.
- **To update or add social links:** Edit the `SOCIAL_LINKS` object at the top of `static/js/bottombar.js`:
  ```javascript
  const SOCIAL_LINKS = {
    linkedin: 'https://www.linkedin.com/in/...',
    github: 'https://github.com/minhleonardo',
    twitter: 'https://x.com/...',
    email: 'mailto:minhlionel19903@gmail.com',
    scholar: 'https://scholar.google.com/citations?user=...'
  };
  ```
  Every page (`index.html`, `publications.html`, `contact.html`) inherits updates automatically.

### 3.3. Theme System (Sun vs. Moon)
Themes are managed via CSS variables in `static/css/style.css` and persisted via `localStorage.getItem('theme')` in `static/js/main.js`:

| Token | ☀️ Sun Mode (Default / Cardinal Crimson) | 🌙 Moon Mode (Marcel Torne Slate Blue) | Usage |
| :--- | :--- | :--- | :--- |
| `--bg` | `#edeaea` | `#e5e8eb` | Page background & header glass |
| `--surface` | `#e2dbdb` | `#dce1e6` | Card background & hover state |
| `--text` | `#3d2226` | `#28435c` | Main body text |
| `--strong` | `#8c1515` | `#28435c` | Bold `<strong>` text |
| `--accent` | `#8c1515` | `#435d75` | Site title, active tabs, dates |
| `--muted` | `#a38487` | `#8ca0ab` | Borders, inactive links, dividers |
| `--border-soft` | `#d9cecf` | `#cfd7de` | List separators (`<hr>`, `<li>`) |
| `--link` | `#1387e6` | `#1387e6` | Hyperlink color |
| `--link-hover` | `#821616` | `#0d66b3` | Hyperlink hover color |

- **CSS Implementation:** Base variables are defined in `:root`. Moon mode overrides are applied under `[data-theme="moon"]`.
- **Never hardcode hex colors** in new components. Always use `var(--token-name)`.

### 3.4. Typography & Fonts
- **Body & Headings:** `'Quicksand'` (weights 300–700) or `'Raleway'` / `'Lato'` (configured in `--font-main`).
- **Code & BibTeX:** `'Source Code Pro'`, monospace (configured in `--font-mono`).
- Google Fonts stylesheet is preconnected and loaded in the `<head>` of all HTML files.

### 3.5. Responsive Breakpoints
- **Desktop (`> 960px`):**
  - Two-column About section: Left column has Bio tabs, News, Awards; Right column has sticky portrait avatar (`top: 170px`).
  - Floating bottom bar anchored at bottom-left (`position: fixed; bottom: 0; left: 0`).
- **Tablet (`<= 960px`):**
  - Single-column flow: Portrait shifts above the Bio text; sticky positioning is disabled.
  - Floating bottom bar centers at the bottom of the viewport with a frosted glass backdrop.
- **Mobile (`<= 640px`):**
  - Header padding is reduced, navigation font size is compacted (`14px`).
  - Bio tabs and filters expand to full width (`flex: 1 1 100%`).
  - News items stack dates above text.
  - Publication cards stack thumbnail on top of publication details.

---

## 4. Local Development & Workflow

### 4.1. Running the Local Preview Server
Because `index.html` uses `fetch()` to embed `publications.html`, you **must** serve the site via HTTP rather than opening `.html` files directly in the browser.

Run in PowerShell / Terminal:
```powershell
cd D:\trap\magic_lab\website\minhleonardo.github.io
python -m http.server 8000
```
Then open in browser:
```text
http://localhost:8000/index.html
```

### 4.2. Deployment to GitHub Pages
1. Ensure all changes are committed cleanly to git:
   ```bash
   git status
   git add <files>
   git commit -m "feat(content): update publications and bio"
   ```
2. Push directly to the `main` branch:
   ```bash
   git push origin main
   ```
3. GitHub Pages deploys automatically from the root directory of the `main` branch. Allow ~1–2 minutes for changes to propagate live.

### 4.3. Cache Busting
When updating `static/css/style.css`, bump the version query parameter in all HTML files:
```html
<link rel="stylesheet" href="./static/css/style.css?v=12">
```

---

## 5. Content Update Recipes for Agents

### 5.1. Updating Bio Text
1. Open `index.html`.
2. Locate the two tab panels:
   - `<section id="bio-professional" class="bio-panel">`: Academic degrees, current research at VinRobotics, internships, research groups.
   - `<section id="bio-why" class="bio-panel is-hidden">`: Personal research vision, motivation in AI & Humanoid Robotics.
3. Update the text, keeping `<strong>` tags on key affiliations and titles, and wrapping external institutions in `<a>` tags with `target="_blank" rel="noopener noreferrer"`.
4. Consult `text.md` to ensure bio updates match the owner's master text.

### 5.2. Adding a News Item
1. Open `index.html`.
2. Locate `<ul class="news-list">` under `<section id="news">`.
3. Add a new `<li>` at the top of the list:
   ```html
   <li class="news-item">
     <span class="news-date">May 2026</span>
     <span class="news-text">
       Paper accepted at <strong>Conference Name</strong>! Check out the <a href="#" target="_blank" rel="noopener noreferrer">project page</a>.
     </span>
   </li>
   ```
4. If an older item should be hidden under the **"Show More"** accordion, add the classes `news-extra is-hidden` to that `<li>`:
   ```html
   <li class="news-item news-extra is-hidden">
     <span class="news-date">Jul 2024</span>
     ...
   </li>
   ```

### 5.3. Adding a Publication
1. Add any thumbnail image to `static/images/` (prefer `.png` or compressed `.jpg`, ~600px width).
2. Open `publications.html`.
3. Inside `<div class="project-list">`, add a new `<article class="project-card">` block:
   ```html
   <!-- Publication: Title Here -->
   <article class="project-card"> <!-- Add class 'pub-extra' if not featured under 'Selected' -->
     <div class="project-thumb-wrap">
       <img class="project-thumb" src="./static/images/your_thumb.png" alt="Paper teaser figure">
     </div>
     <div class="project-info">
       <h3 class="project-title">Title of the Paper</h3>
       <p class="project-authors">
         Co-Author 1, <strong>Minh Le</strong>, Co-Author 3.
       </p>
       <p class="project-venue">
         <em>Conference / Journal Name 2026</em>
         <span style="color: var(--highlight-red); font-weight: 600;">(Oral Presentation)</span>
       </p>
       <div class="project-links">
         <a href="https://arxiv.org/..." target="_blank" rel="noopener noreferrer">Paper</a>
         <span class="sep">/</span>
         <a href="https://..." target="_blank" rel="noopener noreferrer">Code</a>
         <span class="sep">/</span>
         <button class="bibtex-toggle" type="button" data-target="bib-newpaper">BibTeX</button>
       </div>
       <div id="bib-newpaper" class="bibtex-box is-hidden">
         <button class="copy-bibtex-btn" type="button">Copy</button>
         <pre>@inproceedings{le2026...,
  title={...},
  author={...},
  booktitle={...},
  year={2026}
}</pre>
       </div>
     </div>
   </article>
   ```
4. If the paper should only appear when the filter is set to **"All"** (i.e. not shown under **"Selected"**), add `pub-extra` to the article class: `<article class="project-card pub-extra">`.
5. **Do NOT paste this into `index.html`**; it will be automatically injected by `main.js`.

### 5.4. Updating the Avatar / Portrait
- To change the sticky portrait on the home page:
  - Replace `static/images/avatar.png` (maintain transparent cutout PNG for best aesthetic).
  - Or update the `src` attribute on `<img class="about-portrait-img" src="./static/images/avatar.png" ...>` in `index.html`.

---

## 6. Conventions & Rules for AI Agents

1. **Do Not Overwrite CSS Tokens with Inline Styles:**
   Always use CSS classes or CSS variables (`var(--accent)`, `var(--muted)`, etc.) instead of hardcoded inline color styles.
2. **Preserve External Link Security:**
   All external links (`target="_blank"`) must include `rel="noopener noreferrer"`.
3. **Keep Semantic HTML & ARIA:**
   - Tabs must use `role="tablist"` and button triggers must have `aria-label` or clear text.
   - Images must have meaningful `alt` text.
   - Interactive elements must be `<button>` or `<a>` to preserve keyboard focusability (`tabindex`).
4. **Never Break `main.js` Selectors:**
   - `#publications[data-src]` on `index.html`.
   - `.publications-wrapper` on `publications.html`.
   - `.pub-filter-btn`, `.pub-extra`, `.bibtex-toggle`, `.copy-bibtex-btn`.
   - `#theme-toggle`, `.bio-btn`, `#toggle-news-btn`.
5. **Verify Both Themes:**
   Whenever modifying CSS or HTML components, check visual contrast in both **Sun Mode** (`:root`) and **Moon Mode** (`[data-theme="moon"]`).
6. **Ground Truth Consistency:**
   Before changing academic dates, affiliations, or publication metadata, check `text.md` to ensure data accuracy.
