# Kehinde Oyekanmi Taofeeq, portfolio

A static site. No framework, no build step. Plain HTML, CSS and JavaScript.

## Run it

Option A (no install): open the folder in VS Code, install the **Live Server** extension, right-click `index.html`, choose **Open with Live Server**.

Option B (Node):

    npm install
    npm run dev

Then open http://localhost:3000.

Open it through a local server, not by double-clicking the file, so images and routes behave as they do online.

## Deploy

The live site is connected to the GitHub repository and deploys automatically on every push to `main` through Netlify (publish directory is `.`, no build command). You can also drag this folder onto https://app.netlify.com/drop.

## Folder map

    index.html            page shell, meta tags, header, footer, script order
    css/styles.css        all styles (design tokens are at the top)
    js/01-helpers.js      small helpers
    js/02-projects-data.js   THE CASE STUDY CONTENT: edit text, results and blocks here
    js/03-hero.js         theme toggle, clock, hero headline animation
    js/04-home-cards.js   project cards and the home grid
    js/05-home-extras.js  notes, demo and other home sections
    js/06-frame-data.js   screen player data: which image shows in which player
    js/07-players.js      screen players, before/after, animations
    js/08-case-studies.js builds each case study page from its blocks
    js/09-router.js       hash routing (#projects, #about, #crestplay ...)
    img/                  all images
    favicon.svg, og-image.png, resume PDF

The JS files are plain scripts that share one scope, so keep their order in `index.html`.

## Common edits

- **Change case study text or results:** `js/02-projects-data.js`.
- **Add a screen to a player:** add the image to `img/`, then add `['file-name','Label','Caption']` to the right list in `js/06-frame-data.js`.
- **Add a single image to a case study:** add a block `{img:'img/file.jpg',alt:'...',cap:'...'}` in that project's `blocks` list.
- **Tuck screens behind a toggle:** add `fold:'Label'` to consecutive blocks.
- **Colours and spacing:** the tokens at the top of `css/styles.css`.

## Before launch

1. If you add a custom domain, update the social preview URLs in `index.html`.
2. In Netlify, turn on form notifications so contact form messages reach your email.
