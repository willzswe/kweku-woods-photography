# Kwaku Woods Photography

The site includes Home, About, Portfolio, Portrait, Birthday, Wedding & Engagement, Graduation, Cultural, Video, Contact and Book Now. It uses vanilla JavaScript, Tailwind CSS 4 and Vite. All eleven pages are rendered to static HTML at build time.

## Open on Windows

Extract the entire ZIP and double-click **Open Kwaku Woods.cmd**. It uses Node.js 20 or later and serves the included build on a free local port. Leave the console window open while browsing. Close it to stop the server.

You can also run `npm start` to serve the included build on 127.0.0.1 port 4277. The site uses root-relative paths and must be served over HTTP.

## Edit and build

1. Run `npm ci` in this directory.
2. Run `npm run dev` for development.
3. Run `npm run build`, followed by `node scripts/check.mjs`, after editing.
4. Upload the contents of `dist` to the root of a static website. Use directory index support and serve MP4s with byte ranges.

Edit `src/photographs.js` for gallery order and captions. Edit `src/collections.js` for studio information, covers, the earlier studio series, slide copy and film links. Layouts are in `src/pages.js` and `src/shared.js`. Interactions live in `src/main.js`. The two CSS files in `src` include Tailwind and the studio styling.

## Booking and contact

The forms prepare WhatsApp messages for **+233 55 014 4528**. Confirm the studio uses WhatsApp on this number before a public launch. The visitor reviews and sends the message in WhatsApp. The website stores no enquiries. Dates require confirmation from the studio. Visitors can also call or contact the studio on Instagram. The map link searches for the business and the supplied clinic in Kumasi.

The full logo in `public/kwaku-woods.svg` and the favicon in `public/monogram.svg` follow the supplied logo screenshot. The lettering is outlined, so it needs no fonts. The decorative overlay and the Sora and Playfair Display typefaces follow the supplied Wizzypro reference. Font licences are in `public/fonts`.

## Media

The supplied collection contains 175 JPEGs from [Kwaku Woods Photography](https://www.instagram.com/kwaku.woodsphotography/). The site keeps the original files in `public/images` and serves smaller WebP files from `public/images/previews` for the grids. The viewer opens the original JPEG. The six photographer portraits appear on About.

The five galleries feature 50 portrait, 45 birthday, 42 graduation, 16 wedding and engagement, and 12 cultural photos from this set. Four additional crops serve as previews. Graduation 315 previews 37, graduation 316 and 219 preview 261 at different widths, and wedding 18 previews 52. The older portrait and birthday sittings remain under Studio Series with their original links.

To add a new JPEG, put it in its category directory under `public/images` with a new numeric filename, add its number and caption to `src/photographs.js`, then run `npm run photos` and rebuild. To import from another matching six-folder export, run `npm run photos -- "path/to/images"` instead. Import accepts `image-123.jpg` filenames and skips existing originals. A normal build uses the included files and needs no connection to Instagram.

The nine supplied MP4s are in `public/films` with their original audio. Each still in `public/images/films` comes from its matching video. The homepage features Graduation, Wedding Film 1 and Man in Motion in the order set by `homeFilms` in `src/collections.js`. Portfolio features the first three entries in `films`, and the Video page includes all nine. The browser loads a film when a visitor selects it. Confirm publication permissions for the photos, videos, audio and branding before making the site public.

| Feature | Source |
| --- | --- |
| Twenty studio portraits | [Portrait session](https://www.instagram.com/p/DfPbgU-DUBM/) |
| Four birthday portraits | [Birthday sitting](https://www.instagram.com/p/Dfp3mvzDTIi/) |
