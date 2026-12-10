# Patriot Kusuma Sejati — Personal Portfolio

Personal portfolio website for **Patriot Kusuma Sejati**, a Software Engineer based in Yogyakarta focused on backend systems, web applications, and native desktop software built with Rust and Tauri.

**Live Site:** [patriotkusuma.my.id](https://patriotkusuma.my.id)

![Portfolio Preview](./public/img/screenshot.png)

## Overview

- **Bilingual Support (ID / EN):** Client-side language switching backed by `useSyncExternalStore` and `localStorage` persistence.
- **Live GitHub Metadata:** Server-side fetch against the GitHub REST API (`revalidate: 3600`) with a static fallback so project cards display up-to-date repository activity without blocking renders.
- **Category Filtering:** Filter showcased work across `All`, `Desktop & Systems`, and `Web`, alongside a dedicated Experience timeline.
- **Minimal Editorial Layout:** Two-column responsive layout with a sticky profile sidebar, structured core stack summary, and restrained dark palette.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI Library | React 19, TypeScript 6 |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`) |
| Typography | Inter & JetBrains Mono (`next/font/google`) |
| Telemetry | Vercel Analytics & Speed Insights |
| Hosting | Vercel |

## Project Structure

```text
├── app/
│   ├── globals.css          # Tailwind v4 entry & base theme styles
│   ├── layout.tsx           # Root layout, fonts, metadata, analytics
│   └── page.tsx             # Server-rendered entry fetching GitHub repo stats
├── components/
│   ├── AboutMe.tsx          # Bio & core stack breakdown
│   ├── Footer.tsx           # Footer attribution
│   ├── Profile.tsx          # Sidebar profile, availability, social links, i18n toggle
│   ├── Project.tsx          # Filterable projects & experience tabs
│   ├── Tab.tsx              # Tab switcher component
│   └── TimelineEducation.tsx# Education history timeline
├── lib/
│   └── github.ts            # GitHub API client with ISR caching & fallback
├── locales/
│   ├── en.ts                # English dictionary
│   └── id.ts                # Indonesian dictionary
├── providers/
│   └── LanguageProvider.tsx # i18n React context provider
└── public/
    └── img/                 # Profile photo & README screenshot
```

## Local Development

### Prerequisites

- Node.js `>= 22`
- npm

### Setup

```bash
git clone https://github.com/patriotkusuma/patriotkusumasejati.git
cd patriotkusumasejati
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Build production bundle |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint (`eslint .`) |

## License

This project is open source under the [MIT License](LICENSE).
