# Yuri x Tsuki — Our Lavender Story

A responsive, single-page romantic proposal website.

## Files
- `index.html` — website
- `nightwind.webp` — cover artwork and footer image
- `memory1.webp` — photo 1
- `memory2.webp` — photo 2
- `memory3.webp` — photo 3
- `love.mp3` — **add the actual music file here** (not included yet)

## Run locally
Open `index.html` in a browser. For best results, use a local web server or GitHub Pages.

## Music note
The uploaded file named `music test - shiro.html` was an Instagram messages page export, not an audio file. The page is therefore configured to play `love.mp3`, but that file must be added separately.

## Publish on GitHub Pages
1. Create a new public repository named `yuri-x-tsuki`.
2. Upload all files in this folder to the repository root.
3. In Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`, then Save.
4. GitHub Pages will provide the public website URL.


## Project structure

The website is separated into three maintainable files:

- `index.html` — page structure and content.
- `style.css` — all themes, layout, responsive styles, and animations.
- `script.js` — piano visualizer, media controls, theme switch, stars, gallery interactions, and other behavior.

Keep these three files in the repository root, beside the image, score, and video assets. The HTML loads `style.css` and `script.js` using relative paths.
