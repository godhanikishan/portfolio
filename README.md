# Kishan Godhani · Portfolio

The source of https://kishangodhani.vercel.app. Next.js (App Router), React, TypeScript, Tailwind CSS, GSAP, Motion and Lenis.

## Run it

```bash
npm install
npm run dev      # http://localhost:3005
npm run build    # production build
npm run start    # serve the production build on port 3005
npm run lint
npm run typecheck
npm test         # unit and accessibility tests
npm run format   # Prettier
```

## Where things are

| What                                     | Where                                                                        |
| ---------------------------------------- | ---------------------------------------------------------------------------- |
| Name, jobs, education, case studies, FAQ | `src/content/profile.ts`                                                     |
| Colors and fonts                         | `src/app/globals.css` (the block at the top)                                 |
| Page sections, in order                  | `src/app/page.tsx`                                                           |
| Case study pages                         | `src/app/work/[slug]/page.tsx`                                               |
| Playground demos                         | `src/components/playground/`                                                 |
| Shared pieces: pills, labels, tech chips | `src/components/ui/`                                                         |
| Scroll effects                           | `src/components/scroll-scenes.tsx`, `src/components/sections/work-stack.tsx` |
| Media queries and animation math         | `src/lib/media.ts`, `src/lib/motion-math.ts`                                 |
| Head-turn portrait frames                | `public/turn/` (large) and `public/turn-sm/` (phones)                        |
| Share image, icon, sitemap, robots       | `src/app/opengraph-image.tsx`, `icon.svg`, `sitemap.ts`, `robots.ts`         |

To change the brand color, edit `--accent`, `--accent-glow`, `--panel-from` and `--panel-to` in `globals.css`.

## Branches and deploying

| Branch                   | What it is                                                                                       |
| ------------------------ | ------------------------------------------------------------------------------------------------ |
| `prod`                   | The live site, https://kishangodhani.vercel.app. Changes arrive only by pull request from `dev`. |
| `dev`                    | Work in progress. Vercel builds a preview link for every push.                                   |
| `feature/...`, `fix/...` | One branch per change, cut from `dev`, merged back into `dev` by pull request.                   |

Pull requests, and pushes to `dev` and `prod`, run a format check, lint, type check, tests and a build
(GitHub Actions). A pull request into `prod` can only be merged once they pass.

Set the site's address with `NEXT_PUBLIC_SITE_URL=https://your-domain` in the host's settings
(it defaults to `https://kishangodhani.vercel.app`). It is used for share previews and the sitemap.

## Rules for the content

No employer code, screenshots, Figma frames, internal names or customer data. The pictures in
the case studies and the Playground are original mock-ups with made-up data.

## Motion and accessibility

- With a mouse, the pointer drives the page: the head follows it, and a custom cursor trails it. On phones
  and tablets the scroll does: the head turns, the case studies stack and the demos tilt into place.
- With "reduce motion" on, the loader, cursor, scroll effects and head turn are switched off and the
  page shows its final state.
- With data-saver on, the portrait's frames are only fetched when someone uses it.
- The intro loader plays once per browser session, and any click, key press or scroll skips it.
- If the scripts fail to load, CSS reveals the page by itself after a few seconds.
- Every demo works with a keyboard. The reorder demo has arrow buttons and announces moves.

## Tests

Vitest, with Testing Library and axe for components.

- The four Playground demos (`src/components/playground/__tests__/`): typing, pasting and correcting a code,
  confirming and cancelling plan changes, reordering by keyboard, and an accessibility scan of each demo.
- The portrait (`src/components/head-turn/__tests__/`): which frames to show, and what a drag, a scroll and
  data-saver do.
- The animation math (`src/lib/__tests__/`).
