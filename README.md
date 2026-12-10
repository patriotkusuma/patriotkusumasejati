# Patriot Kusuma Sejati — Portfolio

Personal portfolio website for Patriot Kusuma Sejati, a Software Engineer based in Yogyakarta focused on backend systems, web applications, and native desktop tools with Rust & Tauri.

## Tech Stack
- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4
- **Fonts**: Inter & JetBrains Mono (`next/font/google`)
- **i18n**: Indonesian (`id`) and English (`en`)
- **Analytics**: Vercel Analytics & Speed Insights

## Project Structure
- `app/`: App Router layout, global styles, and server-rendered home page
- `components/`: `Profile`, `AboutMe`, `Project`, `Tab`, `TimelineEducation`, `Footer`
- `lib/github.ts`: GitHub API helper (`revalidate: 3600`) for live repository metadata
- `locales/`: `id.ts` and `en.ts` translation dictionaries
- `providers/`: `LanguageProvider`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
