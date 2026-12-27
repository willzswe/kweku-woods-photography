# Kwaku Woods Photography

Portfolio and booking website for [Kwaku Woods Photography](https://www.instagram.com/kwaku.woodsphotography/) in Kumasi, Ghana. Built with vanilla JavaScript, Tailwind CSS 4, and Vite, pre-rendering all eleven pages to static HTML at build time.

## Pages

- **Home** — Hero showcase, featured work, and selected films (`homeFilms`)
- **About** — Studio story, photographer portraits, and studio FAQs
- **Portfolio** — Curated overview and featured films
- **Galleries** — Portrait, Birthday, Wedding & Engagement, Graduation, and Cultural collections
- **Video** — Full showcase of all nine studio films with poster stills and audio
- **Contact & Book Now** — Direct links and enquiry forms that prepare WhatsApp messages

## Getting Started

Requires **Node.js 20 or later**.

```bash
git clone https://github.com/willzswe/kweku-woods-photography.git
cd kweku-woods-photography
npm ci
```

### Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on `127.0.0.1` |
| `npm run build` | Pre-render all pages into `dist/` |
| `npm run preview` | Preview the production build with Vite |
| `npm start` | Serve `dist/` locally on `127.0.0.1:4277` |
| `node scripts/check.mjs` | Verify the built site after running `npm run build` |
| `npm run photos` | Generate WebP grid previews in `public/images/previews` |

On Windows, you can also double-click **`Open Kwaku Woods.cmd`** to serve the built site on a free local port and open it in your browser. Close the console window to stop the server.

## Project Structure

- `src/pages.js` & `src/shared.js` — Page layouts, navigation, and shared HTML templates
- `src/collections.js` — Studio info, FAQs, covers, Studio Series, slide copy, and film links
- `src/photographs.js` — Gallery order and captions
- `src/main.js` — Client-side interactions and lightbox viewer
- `src/style.css` & `src/portfolio.css` — Tailwind CSS and custom studio styling
- `public/images/` — Original JPEGs and generated WebP previews (`public/images/previews/`)
- `public/films/` — Nine MP4 films with original audio (matching poster stills in `public/images/films/`)
- `public/fonts/` — Sora and Playfair Display fonts and licences
- `public/kwaku-woods.svg` & `public/monogram.svg` — Outlined studio logo and favicon
- `scripts/` — Local server (`serve.mjs`), preview generator (`photos.mjs`), and build check (`check.mjs`)

## Managing Media

The collection contains **175 JPEGs** in `public/images` (50 portrait, 45 birthday, 42 graduation, 16 wedding & engagement, and 12 cultural photos, plus 6 photographer portraits on About and 4 preview crops). Grids serve smaller WebP files from `public/images/previews`, while the viewer opens the original JPEG.

To add a new photo:

1. Place the JPEG in its category folder under `public/images` with a new numeric filename.
2. Add its number and caption to `src/photographs.js`.
3. Run `npm run photos` and rebuild.

To import from a matching six-folder export, run:

```bash
npm run photos -- "path/to/images"
```

The importer accepts `image-123.jpg` filenames and skips existing originals. Normal builds use the included local files and do not require an Instagram connection.

### Films

The nine MP4s live in `public/films` with matching poster stills in `public/images/films`. Videos load only when selected by a visitor.

- **Home** displays `Graduation`, `Wedding Film 1`, and `Man in Motion` (configured via `homeFilms` in `src/collections.js`).
- **Portfolio** displays the first three entries in `films`.
- **Video** displays all nine films.

## Booking & Contact

Forms prepare WhatsApp messages for **+233 55 014 4528**. Visitors review and send messages directly in WhatsApp; the website does not store enquiries. All booking dates require confirmation from the studio. Visitors can also call, reach out on Instagram, or open the studio map link for Kumasi.

## Deployment

Run `npm run build` and `node scripts/check.mjs`, then deploy the contents of `dist/` to the root of a static host. The host should support directory indexes (`/about/` → `/about/index.html`) and HTTP byte-range requests for MP4 streaming.

### Pre-launch Checks

- Confirm the studio uses WhatsApp on **+233 55 014 4528**.
- Confirm publication permissions for all photos, videos, audio, and branding.

## Studio Series

| Feature | Source |
| --- | --- |
| Twenty studio portraits | [Portrait session](https://www.instagram.com/p/DfPbgU-DUBM/) |
| Four birthday portraits | [Birthday sitting](https://www.instagram.com/p/Dfp3mvzDTIi/) |
