# KLS STEAM: A Literary Journal

The website for **KLS STEAM**, a student literary journal from Khan Lab School (Mountain View, California).
Issue 1, Winter 2026. Theme: **dreams**.

## What's on the site

- **Home**: a night sky you can move through and send shooting stars across, the issue's question, a searchable and filterable table of contents, and a private "dream notebook" where readers can answer the prompt (saved only in their own browser).
- **The Issue** and **reading pages** for the Editors' Note, four poems and one prose piece, with text-size controls, a reading progress bar, a "read in the dark" switch and previous/next navigation.
- **The Cover**: an interactive look at *Dreamscapes* by Isha Ghosh, with hotspots that reveal the artist's own words about each part of the painting.
- **Editors**: Shreeya Kurapati and Aria Patel, Co-Editors-in-Chief.
- **Contributors** and **About & masthead**.

## Accessibility (WCAG 2.2 AA)

- Colors from the printed issue (slate navy `#434B5C`, cover-script red, paper white), with every text pair at 4.5:1 or better in both the light (dawn) and dark (night) themes.
- Skip link, landmarks, logical heading order, visible focus rings, 44px touch targets, keyboard-operable menus and hotspots, and live-region announcements for filters and saved notes.
- A pause button for all animation (WCAG 2.2.2); motion is off by default for people who set "reduce motion".
- The cover painting has a full text description, and the decorative wordmark has a text equivalent.
- Checked with axe-core on every page in both themes.

## Editing content

All journal text lives in [`src/content/issue.ts`](src/content/issue.ts). Add a new piece to the `pieces` array and it appears in the contents, search and reading order automatically.
Poems use one line per line, a blank line between stanzas, and leading spaces for an indented line. Wrap text in `*asterisks*` for italics.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Built with Next.js and deployed on Vercel's free Hobby plan.

## Rights

Copyright © 2026 by KLS STEAM and Khan Lab School. All rights revert to the individual student authors and artists upon publication. No part of this publication may be reproduced without permission from the individual creators or KLS STEAM.
