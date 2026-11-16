# Project guidance

Orvello Interiors is created and developed by UncleT Media.

## Project rules

- Shared site chrome lives in `src/components/site/` and `src/routes/__root.tsx`; pages use TanStack file-based routing in `src/routes/`.
- The homepage retains its full set of sections, while the shared navigation links to dedicated pages.
- Scroll-in animation uses the shared `Reveal` component + `reveal` utility in `src/styles.css`, so motion stays consistent and respects reduced-motion.

