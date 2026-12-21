# Staan.Site

A minimal portfolio website built in pure HTML, CSS, and vanilla JavaScript with **Liquid Glass** visuals and spring animations. Zero build tools required — works directly on GitHub Pages or by opening `index.html`.

## Features

- **Floating Liquid Glass UI**: Top navigation capsule with peeking avatar, `Contact Me` modal, frosted message cards on Home, paired image frame + detached caption pills on Photos & Projects, and a bottom tab dock.
- **Liquid Glass Animations**:
  - Sliding & **draggable** active lens pill on the bottom dock with squash-and-stretch spring physics and glint sweep
  - Cursor-reactive specular highlight and subtle 3D liquid tilt on glass cards
  - Directional spring blur transitions between **Home (1)**, **Photos (2)**, and **Projects (3)**
  - Keyboard shortcuts: `1` / `2` / `3`, `←` / `→`, `E` to toggle the Quick Editor, `Esc` to close dialogs
- **Dead-Simple Placeholder Editing**: Edit one file (`content.js`) **or** use the built-in Quick Editor drawer in the browser.

## How to Change or Add Placeholders (Tab 2 & Tab 3)

### Option 1: Edit `content.js` directly (recommended for GitHub)

1. Drop your image inside the `assets/` folder (for example `assets/my-photo.jpg`).
2. Open [`content.js`](content.js) and find the `photos:` array (Tab 2 — camera icon) or `projects:` array (Tab 3 — folder icon).
3. Update `image` and `caption`, or copy and paste another card block:

```js
{
  id: "project-3",
  image: "assets/netreach.png", // leave "" for a clean blank placeholder box
  alt: "NetReach preview",
  title: "NetReach",
  caption: "Built by Stan\nCheck out the live demo",
  link: "https://github.com/staan-site"
}
```

The responsive grid wraps automatically as you add more cards.

### Option 2: Use the Built-in Quick Editor

1. Click the small pencil icon in the bottom-right corner (or press **`E`**).
2. Switch between **Photos (Tab 2)**, **Projects (Tab 3)**, and **Home (Tab 1)**.
3. Click **`+ Add Card`**, upload an image or paste a path/URL, edit the caption, reorder, or delete cards live.
4. Click **`Download content.js`** and replace `content.js` in this repository.

## Files

- `index.html` — Page structure and modals
- `styles.css` — Liquid Glass design tokens, specular rims, animations, and responsive layout
- `content.js` — Single file controlling all text, links, messages, photos, and project cards
- `app.js` — Tab switching, draggable dock lens, modals, and Quick Editor
- `assets/` — Avatar and any images you add for your placeholders

## Hosting on GitHub Pages

1. Go to **Settings → Pages** in this repository.
2. Under **Build and deployment**, select **Deploy from a branch**, pick `main` and `/ (root)`, and save.
