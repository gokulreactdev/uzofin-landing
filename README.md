# UzOFin – Landing Page

A responsive, animated build of the UzOFin landing page from the Figma file
("Interview Task – Senior & Head"). Built with React, SCSS modules and GSAP.

**Live demo:** https://uzofin-landing.netlify.app/

**Repository:** https://github.com/gokulreactdev/uzofin-landing

## Tech stack

- **React 19** with function components and hooks
- **Vite 8** for dev server and production build
- **SCSS modules** with shared tokens (`_variables.scss`) and mixins (`_mixins.scss`)
- **GSAP 3 + ScrollTrigger** (`@gsap/react`'s `useGSAP` for cleanup) for intro, scroll and hover animations
- **Lenis** for smooth scrolling, synced to the GSAP ticker
- **Web Audio API** for interface sounds (generated in code, no audio files)
- **Poppins** self-hosted through `@fontsource` (no external font requests)

## Getting started

Requires Node 18+ (developed on Node 22+).

```bash
npm install
npm run dev       # http://localhost:5173
```

Other scripts:

```bash
npm run build     # production build in dist/
npm run preview   # serve the production build locally
npm run lint      # oxlint
```

## Deploying

It's a static site, so any static host works.

- **Vercel:** import the repo, framework preset "Vite", build command `npm run build`, output `dist`.
- **Netlify:** build command `npm run build`, publish directory `dist`.
- **GitHub Pages:** set `base: '/<repo-name>/'` in `vite.config.js`, build, and publish `dist/`.

## Project structure

```
src/
├── App.jsx                 page composition
├── main.jsx                entry, fonts + global styles
├── assets/                 images and partner logos exported from Figma
├── components/
│   ├── layout/             Navbar, Footer
│   ├── sections/           Hero, Partners, Stats, Suite, ApiBanner, WhyUs, Industry, Cta
│   └── ui/                 Button, Logo, Icons, Preloader, SoundToggle
├── context/                SoundContext (mute state + play()), ReadyContext (preloader done)
├── data/                   section copy kept out of the markup
├── hooks/                  useSmoothScroll, useMediaQuery
├── lib/                    gsap setup, Web Audio synth, clsx
└── styles/                 variables, mixins, global styles
```

Each component lives in its own folder with a matching `*.module.scss`, so styles
stay scoped and components are easy to move around.

## Features

- Pixel-matched to the 1728px Figma frame (1440px content column), fluid
  typography/spacing via a `fluid()` clamp helper down to 375px
- Breakpoints at 1024px (tablet) and 768 / 560px (mobile); hamburger menu on tablet and below
- Preloader that waits for fonts and images, then hands off to the hero intro
- Hero intro timeline, mouse parallax on the rings, scroll-scrubbed parallax
- Count-up statistics, rotating 3D ribbon tied to scroll
- Infinite feature marquees that slow down on hover and react to scroll speed
- Auto-playing "Industry Standard" carousel with drag/swipe, arrows and keyboard support
- Hide-on-scroll navbar with dropdown menus
- Optional sound effects (hover ticks, click pops, carousel whoosh) – off by default,
  toggle in the bottom-right corner, preference saved in `localStorage`
- Respects `prefers-reduced-motion`

## Assumptions

- The Figma file is view-only, so spacing and font sizes were measured from the
  prototype frame rather than read from Dev Mode. Values may be off by a pixel or two.
- Poppins is used throughout. The logo is rebuilt as text + SVG since no vector
  export of it was available.
- The "Why UzOFin?" marquee in the design contains a leftover placeholder item
  ("Write a attractive hero title for the following website…"); it was left out.
  Some marquee items were cut off in the design, so their descriptions were completed.
- Copy that is placeholder in the design (lorem ipsum in "Industry Standard",
  the PromptVerse paragraph) is kept as-is.
- Navbar dropdown items and link targets are placeholders (`#`).

## Known issues

- Sound only starts after the user turns it on – browsers block audio before a user gesture.
- `backdrop-filter` is not supported in some older Firefox versions; the glass
  surfaces fall back to a plain translucent background there.

## Browser support

Targets current Chrome, Edge, Firefox and Safari. Only widely supported CSS is
used, with `-webkit-` prefixes where Safari still needs them (`backdrop-filter`,
`background-clip: text`, `mask-image`).
