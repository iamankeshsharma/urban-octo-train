# Project Context

## Overview

This repository is a personal developer portfolio. The stated goal is to represent professional experience, technical skills, and projects accurately while preserving the existing UI. A CMS is a longer-term goal, but no CMS is implemented.

## Confirmed stack

- React 18 and React DOM 18
- Vite 5 with `@vitejs/plugin-react`
- TypeScript 5
- Tailwind CSS 3, PostCSS, and Autoprefixer
- `tailwind-merge` for merging utility classes
- Vitest, jsdom, and React Testing Library
- ESLint, Prettier, and Husky

Versions and scripts are declared in `package.json`; TypeScript compiler settings are in `tsconfig.json`; Vitest uses `vite.config.ts` and `vitest.setup.ts`.

## Repository map

```text
.
├── public/
│   ├── assets/user.jpeg
│   └── favicon.svg
├── src/
│   ├── api/contact.ts
│   ├── components/
│   │   ├── ContactUs/
│   │   ├── ExperienceCard/
│   │   ├── ExperienceSection/
│   │   ├── Footer/
│   │   ├── FooterNote/
│   │   ├── HeroSection/
│   │   ├── NavigationBar/
│   │   ├── ProjectCard/
│   │   └── ProjectSection/
│   ├── constants/index.ts
│   ├── constants/svgs.tsx
│   ├── Hooks/utilities.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── vitest.setup.ts
```

There is no `src/pages/` or `src/styles/` directory in the audited tree; README's sample tree is outdated.

## Entry point, routing, and page structure

`src/main.tsx` mounts `App` into `#root` under `React.StrictMode` and imports `src/index.css`. `src/App.tsx` composes one scrolling page: fixed `NavigationBar`, then hero, experience, projects, contact (with social footer as children), and footer note. No router or route configuration was found. Navigation uses in-page hash anchors.

## Components

- `NavigationBar`: responsive anchor menu with mobile open/close state.
- `HeroSection`: profile image, name, animated role label, and skills row.
- `ExperienceSection` / `ExperienceCard`: experience entries and timeline presentation.
- `ProjectSection` / `ProjectCard`: project cards.
- `ContactUs`: form, validation, Turnstile lifecycle, submission feedback.
- `Footer`: social icon links.
- `FooterNote`: GitHub attribution.

Each component directory has a barrel `index.ts` or `index.tsx` where present. Component tests are colocated as `*.test.tsx`.

## Styling and animation

`src/index.css` contains Tailwind base, components, and utilities directives. `tailwind.config.js` scans `index.html` and `src/**/*.{js,ts,jsx,tsx}` and extends Space Mono, neutral/accent colors. Components carry most layout and responsive styling through Tailwind classes. `tailwind-merge` is used for class overrides in several components. The hero typewriter is custom React state/effect logic in `src/Hooks/utilities.ts`; a Tailwind `animate-ping` element supplies a cursor-like animation. No animation package was found.

## Content and data flow

`src/constants/index.ts` contains `navLinks`, `tags` (rotating role strings), `skills` (SVG component references), `experiences`, `projects`, and `socialLinks`. `App.tsx` passes navigation, experience, projects, and social arrays into sections/components. Some components also import the constants directly, and prop types are inferred from constant array types. The hero name and image path, section headings, contact labels, and footer wording are component literals. The SVG icon components are in `src/constants/svgs.tsx`.

Contact submission is separate from portfolio content: `src/api/contact.ts` posts to `${import.meta.env.VITE_BASE_URL}/api/contact`; `ContactUs.tsx` reads `VITE_TURNSTILE_SITE_KEY`; `index.html` loads Cloudflare Turnstile. Do not inspect or expose `.env` values in documentation.

## Key dependencies and project configuration

Runtime dependencies are React, React DOM, and `tailwind-merge`. The project uses no routing, animation, or CMS dependency in the audited package manifest. `package.json` scripts: `dev`, `build` (`tsc && vite build`), `lint`, `preview`, `test` (Vitest), and `prepare` (Husky).

For audit, content classifications, decisions, and current handoff, see [PORTFOLIO_AUDIT.md](PORTFOLIO_AUDIT.md), [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md), [DECISIONS.md](DECISIONS.md), and [PROGRESS.md](PROGRESS.md).
