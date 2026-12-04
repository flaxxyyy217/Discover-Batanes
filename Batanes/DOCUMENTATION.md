# Discover Batanes — Project Documentation

This document explains what the website is, how it is built, and how to run, edit, and deploy it. It is written for a beginner.

---

## 1. Project overview and purpose

**Discover Batanes** is a static, multi-page travel-guide website about Batanes, the northernmost province of the Philippines. It was created by a group called **The Ivatan Explorers** (five members listed in the footer).

The site shares information about the province and the group's trip, including:

- General information about Batanes
- Tourist attractions
- The group's travel experiences and daily itinerary
- A photo gallery
- Local food and places to eat
- Places to stay
- A travel guide (transportation, sample itinerary, expenses, tips)
- Things to do
- A contact / group-credits page

The site is completely static: plain HTML, CSS, and JavaScript. There is **no backend, database, build step, package manager, framework, or login system**. Everything runs in the browser.

---

## 2. Technologies used

| Technology | How it is used |
|---|---|
| **HTML5** | One `.html` file per page |
| **CSS3** | Layout, colours, dark mode, responsive design, using CSS variables |
| **Vanilla JavaScript** | Builds the shared header/footer, handles the menu, dropdowns, and theme toggle |
| **Google Fonts** | `Bricolage Grotesque` for headings/logo and `Plus Jakarta Sans` for body text |
| **Inline SVG** | Sun/moon icons, hamburger icon, activity icons |
| **SVG favicon** | `assets/favicon.svg` |
| **`localStorage`** | Remembers the user's light/dark theme choice |
| **`matchMedia`** | Detects the OS dark-mode preference and hover-capable devices |
| **`robots.txt` / `sitemap.xml`** | Search-engine instructions |

There are **no dependencies to install**, and **no command is required to build the site**.

---

## 3. Folder and file structure

```
Batanes/
├── index.html                 # Root entry: redirects to pages/home.html
├── 404.html                   # Custom "Page Not Found" page
├── robots.txt                 # Crawler instructions + sitemap location
├── sitemap.xml                # List of page URLs for search engines
├── DOCUMENTATION.md           # This file
├── assets/
│   ├── favicon.svg            # Small site icon
│   ├── css/
│   │   ├── style.css          # Page layout and component styles
│   │   └── theme.css          # Colours, dark mode, header, footer, nav
│   ├── js/
│   │   ├── theme-init.js      # Applies saved theme before page draws
│   │   └── components.js      # Builds header/footer; menus; theme toggle
│   └── images/                # 22 JPG photos used across the pages
└── pages/
    ├── home.html              # Home page
    ├── about.html             # About Batanes
    ├── attractions.html       # Tourist attractions
    ├── experiences.html       # Trip story, itinerary, highlights
    ├── gallery.html           # Photo gallery (Places / Activities / Food)
    ├── food.html              # Local dishes and where to eat
    ├── stay.html              # Accommodation options
    ├── guide.html             # Travel guide
    ├── activities.html        # Things to do
    └── contact.html           # Group members and contributions
```

### What each file does

| File | Purpose |
|---|---|
| `index.html` | A tiny redirect page. A `<meta http-equiv="refresh">` sends visitors to `pages/home.html`. There is also a visible fallback link. |
| `404.html` | Shown by static hosts when a URL does not exist. It has its own hard-coded header and footer (it does **not** load `components.js`). It uses `noindex`. |
| `robots.txt` | Tells search-engine crawlers they may crawl the whole site and points them to the sitemap. |
| `sitemap.xml` | Lists the 10 content page URLs for search engines. |
| `assets/css/style.css` | Main styles: buttons, banners, grids, cards, timeline, gallery, tables, activity cards. |
| `assets/css/theme.css` | Colour variables for light/dark themes, the glass header, navigation, dropdowns, footer, skip link, and responsive/accessibility rules. |
| `assets/js/theme-init.js` | Reads the saved theme (or the OS preference) and sets `data-theme` on `<html>` before CSS is applied, preventing a flash of the wrong theme. |
| `assets/js/components.js` | Injects the shared header and footer into every content page, builds the navigation, and handles dropdowns, the mobile menu, and the theme toggle. |
| `assets/favicon.svg` | The browser-tab icon. |

### Image files (`assets/images/`)

| Image | Used on |
|---|---|
| `amboy_hometel.jpg` | Stay |
| `basco_lighthouse.jpg` | Attractions |
| `basco_lighthouse2.jpg` | Gallery (Places) |
| `boating.jpg` | Gallery (Activities) |
| `casa_feliciano.jpg` | Stay |
| `chavayan_stone_house_village.jpg` | Attractions |
| `cycling.jpg` | Gallery (Activities) |
| `flying_fish.jpg` | Gallery (Food), Food |
| `hiking.jpg` | Gallery (Activities) |
| `iraya.jpg` | Gallery (Places) |
| `location_pin.jpg` | About (map image) |
| `lunis.jpg` | Gallery (Food), Food |
| `residencia_du_basco.jpg` | Stay |
| `sabtang_island.jpg` | Attractions |
| `sabtang_island2.jpg` | Gallery (Places) |
| `sightseeing.jpg` | Gallery (Activities) |
| `supas.jpg` | Gallery (Food), Food |
| `tukon_chapel.jpg` | Attractions |
| `uvud_balls.jpg` | Gallery (Food), Food |
| `valugan_boulder_beach.jpg` | Attractions |
| `valugan_boulder_beach2.jpg` | Gallery (Places) |
| `vayang_rolling_hills.jpg` | Attractions |

---

## 4. What's on each page

| Page | Main content |
|---|---|
| **Home** (`pages/home.html`) | Full-screen hero banner ("Discover Beyond The Ordinary"), a short welcome message, and four link cards: About, Attractions, Food, Travel Guide. |
| **About** (`pages/about.html`) | Intro banner, "Where is Batanes?" with a map image, four quick-fact boxes (Location, Capital, Main islands, People), a "History and background" section, and a "Why visit?" section with a button to Attractions. |
| **Attractions** (`pages/attractions.html`) | Six photo cards: Valugan Boulder Beach, Basco Lighthouse, Chavayan Stone House Village, Sabtang Island, Vayang Rolling Hills, and Tukon Chapel. Each has a photo, description, and a tip. Ends with a "Read Our Experiences" button. |
| **Experiences** (`pages/experiences.html`) | A short trip summary, a nine-day timeline (Day 1–9), five member quotes ("Stories from the group"), four "Trip highlights" boxes, and a button to the Gallery. |
| **Gallery** (`pages/gallery.html`) | Three photo sections — Places, Activities, and Food — with 12 captioned images in total. Ends with a button to the Food page. |
| **Food** (`pages/food.html`) | Four dish cards (Uvud Balls, Luñis, Flying Fish/Dibang, Supas) and a "Where to eat" list (Honesty Cafe, Pension Ivatan Hometel and Restaurant, Café du Tukon). Ends with a button to Stay. |
| **Stay** (`pages/stay.html`) | Three accommodation cards (Amboy Hometel, Residencia du Basco, Casa Feliciano) with location, description, and price range, plus "Booking tips" and a button to the Travel Guide. |
| **Travel Guide** (`pages/guide.html`) | "Getting there", "Getting around" (four transport cards), a three-day "Sample itinerary" timeline, an "Estimated expenses" table, a "Travel tips" list, and a button to Things to Do. |
| **Things to Do** (`pages/activities.html`) | Six activity cards with SVG icons: Hill walks, Island hopping, Sightseeing, Photography, Biking, Sunset viewing. Ends with a "Contact Us" button. |
| **Contact** (`pages/contact.html`) | "Our group contributions" — a list of the five members and what each worked on. It does **not** contain an email address, phone number, or contact form. |
| **404** (`404.html`) | "Page Not Found" message with links back to the home page. Uses a static copy of the header/footer. |

---

## 5. Features and how they work

### Shared navigation
- Every page in `pages/` contains an empty `<div id="site-header"></div>`.
- `assets/js/components.js` fills that container with a logo, navigation, theme button, and mobile menu button.
- The nav has these top-level items:
  - **Home** → `home.html`
  - **Discover** (dropdown) → About, Attractions, Things to Do
  - **Visit** (dropdown) → Food, Stay, Travel Guide
  - **Our Trip** (dropdown) → Experiences, Gallery
  - **Contact** → `contact.html`
- The current page is highlighted using `aria-current="page"` and an `is-active` class on the dropdown parent.

### Dropdown menus
- On devices that support hover and are at least 921px wide, dropdowns open on hover.
- On touch devices and narrower screens, they open on click/tap.
- Buttons have `aria-haspopup="true"` and `aria-expanded`.
- Keyboard support: **Arrow Down / Arrow Up** opens the dropdown and moves focus into it; **Escape** closes menus and returns focus to the button.

### Mobile menu
- Below 921px, the horizontal nav is replaced by a hamburger button.
- Clicking the hamburger toggles the `nav-open` class on the header, which shows the nav panel; `aria-expanded` is updated.

### Dark mode / light mode
- `theme-init.js` runs early in the `<head>`. It reads `localStorage` key `theme`; if nothing is saved, it uses the operating system's `prefers-color-scheme`.
- It sets `data-theme="dark"` or `data-theme="light"` on the `<html>` element.
- `theme.css` defines two sets of colour variables under `:root` (light) and `html[data-theme="dark"]`.
- The header has a sun/moon toggle button. Clicking it switches the theme, saves the choice in `localStorage`, and updates the button's `aria-label`.
- The 404 page has a static header without the theme toggle, but it still respects the saved theme through `theme-init.js`.

### Responsive design
- The header switches to the hamburger menu at `max-width: 920px`.
- The gallery uses 4 columns, becomes 2 columns at `max-width: 768px`, and 1 column at `max-width: 500px`.
- Most card grids automatically fit the available space using CSS `grid-template-columns: repeat(auto-fit, ...)`.

### Accessibility features
- A **"Skip to content"** link appears when you press Tab on page load and jumps to `<main id="main-content">`.
- Visible focus outlines via `:focus-visible`.
- Images have `alt` text, `width`/`height`, `loading="lazy"`, and `decoding="async"`.
- `prefers-reduced-motion` disables transitions.
- Dropdowns use ARIA attributes and keyboard controls.

### Other features
- A custom 404 page.
- A glass/blur header with a solid fallback when `backdrop-filter` is unsupported (`@supports`).
- SEO/social `<meta>` tags on content pages: description, `theme-color`, Open Graph (`og:type`, `og:title`, `og:description`), and `twitter:card`.
- `robots.txt` and `sitemap.xml` for search engines.

---

## 6. Shared components, CSS, and JavaScript

### Shared header and footer
- Content pages (`pages/*.html`) **do not** contain the header/footer markup directly. They contain placeholders:
  ```html
  <div id="site-header"></div>
  ...
  <div id="site-footer"></div>
  ```
- `components.js` fills these at runtime. This keeps the navigation in one place.
- **Important:** `404.html` does **not** use `components.js`; its header and footer are hard-coded. If the navigation changes, update `404.html` separately.
- Because the nav links are relative (for example `home.html`), `components.js` only works correctly when the pages are opened from inside the `pages/` folder (which is how the site is built).

### CSS structure
- **`theme.css`** = design tokens and site-wide chrome:
  - Light/dark colour variables
  - Skip link
  - Fixed glass header
  - Navigation and dropdowns
  - Mobile menu rules
  - Footer
  - Focus and reduced-motion rules
- **`style.css`** = page content styles:
  - Base typography and links
  - Buttons
  - Hero and inner-page banners
  - Content sections and two-column layout
  - Fact boxes, photo cards, timeline, stories
  - Gallery, restaurant list, expense table, activity cards
- Every page loads **`style.css` first, then `theme.css`**. Both are required.

### JavaScript structure
- **`theme-init.js`**: a tiny script that applies the saved theme before CSS renders.
- **`components.js`**: one self-contained function that:
  - Defines the navigation (`NAV`) and member list (`MEMBERS`) as data.
  - Builds the header markup and inserts it into `#site-header`.
  - Builds the footer and inserts it into `#site-footer`.
  - Wires up hover/click dropdowns, keyboard support, the mobile menu, and the theme toggle.

---

## 7. How to run it locally and deploy it

### Run locally

**Option A — open the file directly (simplest)**
1. Open the `Batanes` folder.
2. Double-click `index.html`.
3. It redirects to `pages/home.html`.

This works for casual viewing. Some browsers restrict certain features on `file://`, so the next option is more reliable.

**Option B — use a local web server (recommended)**
1. Open a terminal in the `Batanes` folder.
2. Run:
   ```bash
   python3 -m http.server 8000
   ```
3. Open `http://localhost:8000/` in your browser.

You can also use the **Live Server** extension in VS Code instead of Python.

To test the 404 page locally with a server, visit a URL that does not exist, for example `http://localhost:8000/does-not-exist`.

### Deploy to a static host

The website is the contents of the **`Batanes` folder**. Upload or publish that folder as the site root.

**GitHub Pages**
- The repository remote is `https://github.com/flaxxyyy217/Discover-Batanes.git`.
- The website lives in the `Batanes/` subfolder of the repository. For GitHub Pages, publish the `Batanes` folder as the site root (for example, with a GitHub Actions workflow, or by moving its contents to the published root).
- The actual publish configuration in use is **Needs confirmation**.

**Netlify**
- Drag the `Batanes` folder into Netlify, or set the **publish directory** to `Batanes`.
- Netlify automatically serves `404.html` for unknown URLs.

**Important deployment notes**
- `404.html`, `robots.txt`, and `sitemap.xml` must be at the **published root** to work.
- `sitemap.xml` and the `Sitemap:` line in `robots.txt` currently assume the live site is at:
  `https://flaxxyyy217.github.io/Discover-Batanes/`
  Update these URLs if you use a custom domain or a different deployment path.

---

## 8. How to edit content, add images, and add a new page

### Edit text
1. Open the relevant file inside `pages/`.
2. Find the text between HTML tags.
3. Change the text, save, and refresh the browser.

Example from `pages/about.html`:
```html
<h2>Where is Batanes?</h2>
<p>Batanes is the northernmost province of the Philippines...</p>
```

### Edit the navigation, footer, or member list
- Open `assets/js/components.js`.
- Navigation items are in the `NAV` array.
- Footer members are in the `MEMBERS` array.
- If you change these, also update the static header/footer in `404.html` so it stays consistent.

### Add an image
1. Put the image file in `assets/images/` (lowercase file names are recommended).
2. Reference it from a page in `pages/` using a relative path:
   ```html
   <img src="../assets/images/your-image.jpg" alt="Describe the image"
        width="1200" height="800" loading="lazy" decoding="async">
   ```
3. Set `width` and `height` to the image's real pixel dimensions to prevent layout shift.
4. Always add a meaningful `alt` description.
5. From `404.html` (which is at the root), use `assets/images/...` instead of `../assets/images/...`.

**Photo-card example** (used on Attractions, Food, Stay):
```html
<article class="attr-card">
  <img class="attr-photo" src="../assets/images/your-image.jpg" alt="Name of place"
       width="1040" height="780" loading="lazy" decoding="async">
  <div class="attr-body">
    <h3>Name of place</h3>
    <p>Short description.</p>
  </div>
</article>
```

### Add a new page
1. Copy an existing page from `pages/` (for example `pages/about.html`) to use as a template.
2. Rename it, for example `pages/new-page.html`.
3. Update:
   - `<title>`
   - `<meta name="description">`
   - `og:title` and `og:description`
   - The page banner (`<h1>` and intro text)
   - The content sections
4. Add the page to the navigation in `assets/js/components.js`:
   - For a top-level link, add `{ label: 'New Page', href: 'new-page.html' }` to `NAV`.
   - For a dropdown item, add it to the relevant `items` array.
5. Add the page to `sitemap.xml` using the correct full URL.
6. Link to it from other pages if needed (for example from `pages/home.html`).

### Change colours or fonts
- Colours are CSS variables in `assets/css/theme.css` under `:root` (light) and `html[data-theme="dark"]`.
- Fonts are loaded from Google Fonts in each page's `<head>` and referenced in `style.css`.
- If you change the font family, update both the Google Fonts link and the `font-family` rules.

---

## 9. Known issues and remaining improvements

### Known issues / limitations
- **The Contact page has no real contact method.** It lists group contributions but has no email address, phone number, or form.
- **Header and footer require JavaScript.** On `pages/*.html`, the navigation and footer are injected by `components.js`. If JavaScript is disabled, those pages show no header or footer. (`404.html` uses static markup.)
- **`404.html` duplicates the header/footer.** It does not share `components.js`, so navigation changes must be made in two places. Its mobile navigation is also hidden below 921px because it has no hamburger button, and it has no theme-toggle button.
- **Fonts depend on the internet.** The site loads Google Fonts from a CDN. Offline, it falls back to the system sans-serif font.
- **Hard-coded deployment URLs.** `sitemap.xml` and the `Sitemap:` line in `robots.txt` point to `https://flaxxyyy217.github.io/Discover-Batanes/`. They must be updated for a custom domain or a different publish path.
- **Deployment folder is ambiguous — Needs confirmation.** The website is inside the `Batanes/` subfolder of the repository. The exact GitHub Pages/Netlify publish configuration is not defined in the code.
- **The root `index.html` is a meta-refresh redirect**, not the real home page. The real home is `pages/home.html`.
- **Some content is inconsistent.** For example, Supas is described as turmeric rice in the Gallery/Experiences but as rice with coconut milk on the Food page. There are also minor grammar issues on some pages.
- **The repository root also contains a `Batanes-step1-fixed/` folder** (outside this website folder). It appears to be an older backup copy. Whether to keep or remove it is **Needs confirmation**.

### Possible improvements
- Add real contact details or a contact form to the Contact page (a static form would need a third-party form service, since there is no backend).
- Replace the meta-refresh redirect with a small real landing page or server-side redirects.
- Add `og:url`, `og:image`, and canonical links for better social sharing and SEO (the current pages have Open Graph title/description but not these).
- Optimise images further (for example WebP/AVIF and `srcset`) to reduce page weight. Current images are JPGs.
- Make `404.html` share the same header/footer system as the other pages, or add its own mobile menu and theme toggle.
- Add automated HTML checks or a small lint/test setup if a build step becomes acceptable.
- Review and standardise the wording of dish descriptions across pages.
- Confirm the final live URL and update `sitemap.xml`, `robots.txt`, and the deployment configuration accordingly.
