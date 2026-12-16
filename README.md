# Arpit Agarwal · Arpitronics

A responsive personal portfolio built with HTML, CSS, JavaScript, and Vite. It includes a light and dark theme, keyboard search, a desktop pixel cursor, and local interactive demos. The site needs no API keys or environment variables.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Run `npm run build` to create the production site in `dist`. Use `npm run preview` to check that build locally.

## Deploy to Vercel

1. Extract the ZIP and push the `arpitronics-portfolio` folder to a Git repository. Keep `package.json` and `vercel.json` at the project root.
2. Import the repository in Vercel. The included configuration selects **Vite**, runs `npm run build`, and serves `dist`.
3. Deploy using Node.js 22.x or 24.x.

## Update your profile

- Edit `index.html` to update the introduction, experience, projects, skills, education, and contact links. Add project or GitHub links when you have them.
- The Résumé section prints a summary of the information supplied. When you have a résumé PDF, put it in `public` and add a download link in that section.
- Project graphics are under `public/projects`. The hand-drawn diagrams are decorative and do not document each project's actual internals. To regenerate them after editing the drawing instructions, run `python scripts/draw-project-covers.py` with Pillow and DejaVu fonts installed. Vite builds the site from the included images, so no Python install is needed for deployment.
- `public/profile-irene.svg` is the supplied avatar. `public/cursor-circuit.png` and `public/cursor-circuit-link.png` are the original desktop pointer assets.

## References and attribution

- [Ramx](https://ramx.in/) and the MIT-licensed [Sleek Portfolio](https://github.com/ramxcodes/sleek-portfolio) are the primary layout and typography references. The template license is in `public/notices`.
- [Vedant Anand](https://www.vedant-dev.com/) influenced the short profile and project summaries.
- The profile avatar is the supplied [DiceBear Notionists avatar](https://api.dicebear.com/11.x/notionists/svg?seed=Irene&backgroundColor=ffd35c&tags=mood:positive), based on Zoish’s CC0 1.0 style. Avatar Lab uses DiceBear locally. Bottts Neutral is based on [Pablo Stanley’s Bottts](https://bottts.com/). DiceBear notices are in `public/notices`, and font licenses are in `public/fonts`.
- [Arpitronics on LinkedIn](https://www.linkedin.com/in/arpitronics/) is the contact destination.
