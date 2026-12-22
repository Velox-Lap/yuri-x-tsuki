# Yuri x Tsuki — Our Lavender Story

A responsive, single-page romantic proposal website.

## Files
- `index.html` — website
- `nightwind.webp` — cover artwork and footer image
- `memory1.webp` — photo 1
- `memory2.webp` — photo 2
- `memory3.webp` — photo 3
- `[โน้ตเปียโน] เพลงรัก - Three Man Down.mp4` — music playback source (MP4 with audio)

## Run locally
Open `index.html` in a browser. For best results, use a local web server or GitHub Pages.

## Music note
- The MP4 is used as the soundtrack. The video element is hidden; the page shows a compact music player only.
- The page attempts audible autoplay when it opens. Browsers may block autoplay with sound, so the visitor can tap Play; the first interaction anywhere on the page also retries playback.
- Piano-roll visuals, keyboard simulation, and sheet-music display have been removed.

## Publish on GitHub Pages
1. Create a new public repository named `yuri-x-tsuki`.
2. Upload all files in this folder to the repository root.
3. In Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`, then Save.
4. GitHub Pages will provide the public website URL.


## Project structure

The website is separated into three maintainable files:

- `index.html` — page structure and content.
- `style.css` — all themes, layout, responsive styles, and animations.
- `script.js` — music controls and autoplay attempt, theme switch, stars, gallery interactions, and other behavior.

Keep these three files in the repository root, beside the image and video assets. The HTML loads `style.css` and `script.js` using relative paths.
