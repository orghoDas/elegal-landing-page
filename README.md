# eLegal UK landing page

Investor-facing landing page for eLegal UK, built with Next.js (App Router) and TypeScript.

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run start      # serve out/ locally
npm run typecheck
```

`next.config.ts` uses `output: "export"`, so `out/` can be hosted anywhere
(Vercel, Netlify, Cloudflare Pages, S3).

- Copy lives in `lib/content.ts`, including `CONTACT_EMAIL` (contact@voidstudiotech.co.uk), which the Contact us buttons open.
- Sections are in `components/sections/`, styles in `app/globals.css`.
- Plan prices mirror plan set 2 in `e-lgal-hono`, where they are still placeholders.
