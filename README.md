# True Vine Fighters: project site

The public site for **True Vine Fighters**, a 3D anime arena fighter in development, set in the world of the True Vine saga.

**Live:** https://true-vine-fighters.vercel.app

[![CI](https://github.com/karlagli791/true-vine-fighters-ec/actions/workflows/ci.yml/badge.svg)](https://github.com/karlagli791/true-vine-fighters-ec/actions/workflows/ci.yml)

![The site's opening screen: the key art of Tachi, Kaze Guren and Tatsuya under the title True Vine Fighters](docs/screenshots/hero.jpg)

| Gameplay | Characters | Power System |
| --- | --- | --- |
| ![The gameplay reel playing the versus screen of Kaze Guren against Shimatsu](docs/screenshots/gameplay.jpg) | ![The character select roster beside Kintaro's dossier](docs/screenshots/characters.jpg) | ![The root switch: a flame growing from a True Vine root, with the healing-water slider below](docs/screenshots/power.jpg) |
| Clips from the build play as a reel | In-game portraits and each fighter's dossier | Switch the root; the same fire bears different fruit |

## What's on the page

| Section | What it does |
| --- | --- |
| Hero | Key art and the one-line premise |
| The World | The True Vine and the False Vine, plus an atlas of five nations you can browse with the keyboard |
| Power System | Root → Branch → Fruit, with a root switch that regrows the same fire from either vine, and a slider that turns healing water to ice |
| Characters | A select-screen roster using the in-game portraits, each fighter’s title and fighting style from the build, and links to their clip or nation |
| Themes | The three tensions the story runs on |
| Gameplay | Eight clips recorded from the build, played as a reel that moves on when each clip ends, an annotated HUD, a command list, a frame-by-frame super and a nine-screen gallery |
| Art Direction | The shading rules and stage art |
| Dev Log | Dated milestones and the results of the automated player tour |
| How It's Built | The engine, shaders, pipeline and audio tools |
| Press Kit | A fact sheet and downloads: key art, brand mark, fighter portraits and ten full-size screenshots in one zip |

Each clip has its own link: `/#clip-cold-heart`, for example, opens the reel on Cold Heart, and the link button beside a clip copies its address.

Every gameplay image, clip and fighter portrait was captured from the October 2026 build. The clips come from the game's own scripted player tour, which drives the real menus and matches with a virtual gamepad. Kintaro isn't in the build yet, so his portrait is labelled concept art from the project vault.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, one prerendered page) with React 19
- Tailwind CSS 4 with a small token system in `app/globals.css`
- Started in [v0](https://v0.app), then built out by hand
- Hosted on [Vercel](https://vercel.com). Every push to `main` deploys to production.

## Structure

```
app/
  layout.tsx            fonts, metadata, analytics
  page.tsx              section order
  opengraph-image.jpg   social preview (1200 × 630)
  fonts.css             self-hosted Latin slices of the two display/body faces
  robots.ts, sitemap.ts, manifest.ts
components/             one file per section, plus shared pieces
  site-section.tsx      section shell, filed under Root / Branch / Fruit
  vine-spine.tsx        the vine that grows down the page as you scroll
  use-tabs.ts           roving-tabindex hook behind every tab set
lib/site-content.ts     all copy and data, in one place
public/gameplay/        stills and clips from the build
public/press/           the downloadable press kit
docs/screenshots/       the images in this README, captured from the live site
scripts/                content check: every asset and cross-link resolves
.github/workflows/      CI: content check, build and type check
```

The copy and data live in `lib/site-content.ts`; only section titles and a few one-line intros sit in their components.

## Run it locally

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build (type-checks as part of the build)
pnpm typecheck
pnpm check:content   # every asset and cross-link in lib/site-content.ts resolves
```

GitHub Actions runs the content check, the build and the type check on every push and pull request (`.github/workflows/ci.yml`).

## Accessibility

- Tabs follow the WAI-ARIA pattern: arrow keys, Home and End.
- The menu and lightbox are native `<dialog>` elements, and focus returns to the trigger on close.
- Clips are muted. They play only while on screen and never on their own when the reader prefers reduced motion.
- Phones load a 480p, 30 fps copy of each clip (about a third of the size of the 720p60 master).
- Every image has alt text, and every control has a visible focus ring.
- In Windows High Contrast, the selected tab is framed in the system highlight color.
- The page works without JavaScript: content is server-rendered, the section headers reveal with pure CSS (only the Themes underline waits for script), and on small screens the Menu button becomes a link to the section list in the footer.

## Quality checks

Last run against the live site on December 2, 2026:

| Check | Result |
| --- | --- |
| Lighthouse, mobile and desktop | 100 in Performance, Accessibility, Best Practices and SEO |
| axe-core (WCAG 2.2 AA and best practices), desktop and phone widths | No violations |
| Keyboard walk through every tab stop | Each stop reachable, named and visibly focused |
| Layout from 320px to 1920px wide, phones held both ways, 720px-tall laptops | No sideways scroll; dialogs and clip controls stay on screen |
| WCAG text spacing (1.4.12) and Windows High Contrast | No clipped text; the selected tab stays marked |
| Links and media | Every link, image, clip and download returns 200 |

Production responses carry a Content-Security-Policy that allows only this origin, plus `nosniff`, `Referrer-Policy`, `X-Frame-Options` and `Permissions-Policy` headers (`next.config.mjs`).

## Credits

True Vine Fighters and its characters, art and footage belong to the project's creator. The site code is in this repository. The fonts (Dela Gothic One, Zen Kaku Gothic New, IBM Plex Mono) are used under the SIL Open Font License.
