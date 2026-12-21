# Staan.Site

A minimal portfolio website built in pure HTML, CSS, and vanilla JavaScript with **Liquid Glass** visuals and spring animations. Zero build tools required — works directly on GitHub Pages or by opening `index.html`.

## Features

- **Floating Liquid Glass UI**: Top navigation capsule with peeking avatar, `Contact Me` modal, frosted message cards on Home, paired image frame + detached caption pills on Photos & Projects, and a bottom tab dock.
- **Liquid Glass Animations**:
  - Sliding & **draggable** active lens pill on the bottom dock with squash-and-stretch spring physics and glint sweep
  - Cursor-reactive specular highlight and subtle 3D liquid tilt on glass cards
  - Directional spring blur transitions between **Home (1)**, **Photos (2)**, and **Projects (3)**
- Keyboard shortcuts: `1` / `2` / `3`, `←` / `→`, `Esc` to close dialogs
- **Content configured in one place**: All site content is read-only on the website and is edited in `content.js`.

## How to Change or Add Content

1. Put any images inside the `assets/` folder (for example `assets/my-photo.jpg`).
2. Open [`content.js`](content.js) and update the matching section:
   - `profile` for site and contact details
   - `messages` for Home cards
   - `photos` for the Photos tab
   - `projects` for the Projects tab

For photo and project cards, update `image` and `caption`, or copy and paste another card block:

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

The responsive grid wraps automatically as you add more cards. Reload the website to see changes.

## Files

- `index.html` — Page structure and modals
- `styles.css` — Liquid Glass design tokens, specular rims, animations, and responsive layout
- `content.js` — Single file controlling all text, links, messages, photos, and project cards
- `app.js` — Tab switching, draggable dock lens, and modals
- `assets/` — Avatar and any images you add for your placeholders

## Hosting on GitHub Pages

1. Go to **Settings → Pages** in this repository.
2. Under **Build and deployment**, select **Deploy from a branch**, pick `main` and `/ (root)`, and save.
