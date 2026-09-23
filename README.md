# HEY Play Next.js

Next.js + Tailwind CSS starter for the HEY Play site.

## Structure

- `src/app` - routes, layouts, metadata, API routes
- `src/components` - reusable UI components
- `src/content` - page content and CMS-ready fallback data
- `src/lib` - repository, SEO, and utility helpers
- `src/types` - shared TypeScript types

## Commands

- `npm install`
- `npm run dev`
- `npm run build`

## Notes

- The app is wired for server-side rendering and SEO-friendly metadata.
- Content is currently backed by local data, but the repository boundary makes it easy to swap in a real API later.
- Copy `.env.example` to `.env.local` and set your real site/API URLs before deployment.
