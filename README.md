# Cyber AI Developer Portfolio

Futuristic • Glassmorphism • Cyberpunk single-page developer portfolio.
Built with TanStack Start (React 19 + Vite 7) and Tailwind CSS v4.

live demo:https://cyber-portfolio-44yq.vercel.app/
## Run locally

```sh
npm install
npm run dev      # http://localhost:8080
npm run build    # production build
```

## Structure

```
public/                 static files (favicon, robots.txt)
src/
  assets/               hero-portrait.png (AI portrait used in the hero)
  components/ui/        shadcn/ui components
  hooks/use-mobile.tsx
  lib/utils.ts          cn() helper
  routes/
    __root.tsx          app shell, fonts, SEO meta
    index.tsx           the whole portfolio page (all sections)
  router.tsx            TanStack Router setup
  styles.css            design tokens, neon/glass utilities, animations
  server.ts / start.ts  SSR entry points
vite.config.ts
```

`src/routeTree.gen.ts` is auto-generated on first `npm run dev`.
