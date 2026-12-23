# IONIK — Play Beyond (Static Website)

A clean, static HTML/CSS/JS version of the IONIK concept website, refactored from the single self-contained file `IONIK_V36_Motion.html`.

## What Was Going On Before?

`IONIK_V36_Motion.html` was **1.24 MB** on just **40 minified lines**, which made it hard to read and deploy. Under the hood:

- **97% of the file** was just **3 images pasted inline as base64 text** — repeated **8 times** total (the hero photo 4×, the logo 3×, and the bottle diagram 1×).
- All CSS, HTML, and JavaScript were crammed into the same file (with 2 separate `<style>` tags, 3 separate `<script>` tags, and inline `onclick` handlers).
- There was **no `index.html`**, which most static hosts expect as the site entry point.
- A few inline styles were dead code overridden by `!important` CSS rules (the 6 product card background photo URLs, inline retailer brand colors, and an inline `36px` heading size).

## Project Structure

```text
IonikLife/
├── index.html                  # Main page (entry point for any web host)
├── css/
│   └── styles.css              # All styles, organized by section
├── js/
│   └── main.js                 # Menu, motion toggle, local drafts, enquiry download
├── assets/
│   └── images/
│       ├── hero-cyclist.jpg            # Used in hero, impact, and story card
│       ├── ionik-logo.png              # Used in header, purpose, and footer
│       └── bottle-cross-section.webp   # Used in engineering section
├── IONIK_V36_Motion.html       # Original untouched backup (can be deleted once verified)
└── README.md
```

**No build step or framework is required.** This is pure HTML, CSS, and JavaScript.

## External Media Loaded at Runtime

Even after extracting the 3 local images, the page still loads:
- **Google Fonts:** `Manrope`
- **Unsplash photos (2 visible):** used on the "The early risers" and "The everyday athlete" story cards
- **Pexels video + poster:** background video in the "Our Purpose" section

> Note: If you want full control over uptime and speed before launch, consider downloading those Unsplash/Pexels files into `assets/` and replacing the URLs.

## Preview Locally

You can simply double-click `index.html`, or run a quick local server from this folder:

```bash
npx serve .
```

## How to Deploy (Free & Easy)

Because there is no build step, you can deploy this folder directly to any static host:

### Option 1: Netlify Drop (fastest, no account CLI needed)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop this folder (you can delete `IONIK_V36_Motion.html` first so you don't upload the extra 1.2 MB backup).
3. You immediately get a live HTTPS URL.

### Option 2: Vercel
1. Install Vercel CLI or push this folder to a GitHub repo.
2. Import the repo at [https://vercel.com/new](https://vercel.com/new) with Framework Preset set to **Other** (no build command, output directory `.`).

### Option 3: GitHub Pages
1. Push these files to a GitHub repository.
2. Go to **Settings → Pages → Source**, choose **Deploy from a branch** (`main` / `/ (root)`).

### Option 4: Firebase Hosting / Cloudflare Pages
- Serve this directory as the public/static root with no build command.
