# RUxCuber — Phase 1 shell

RUxCuber is an independent speedcubing community platform founded by Oniru Petniehnic.

## Phase 1 included
- React + TypeScript + Vite application shell
- RUxCuber branding and dark carbon / gold / silver visual system
- Responsive Home, Timer, VS, Tournament, Method and Setting navigation
- Animated CSS cube, ambient fog and edge energy; Lite Animation toggle and reduced-motion support
- Share action with native share / clipboard fallback
- PWA manifest (`name: RUxCuber`, `short_name: RU`) and service worker shell cache
- No seeded users, fake opponents, fake rankings, or fake sponsor content

## Explicitly not implemented yet
Authentication, account linking, roles, profiles, solo timing, scrambles, Bluetooth, algorithms, live matches, tournaments, ranks, moderation, sponsor uploads, record verification, and offline solve synchronization. The page sections are honest phase markers, not working simulations.

## Run locally
1. Install Node.js 20 or later.
2. In this folder run `npm install`.
3. Run `npm run dev`.
4. For a production build run `npm run build`, then `npm run preview`.

## PWA testing
Service workers require localhost or HTTPS. Build and preview locally, then use a Chromium-based browser's install option. Android/desktop install support depends on browser and platform. SVG icon support varies; add platform-specific PNG icon sizes before store distribution.

## Deployment
Deploy the Vite project to a static host such as Vercel, Netlify, or Cloudflare Pages:
- Build command: `npm run build`
- Output directory: `dist`
- No environment variables are required for Phase 1.
- Do not add private secrets to `VITE_*` variables; Vite embeds them in the browser bundle.

## Phase plan
1. Design system, navigation, PWA shell — this deliverable.
2. Supabase Auth, Google/WCA OAuth, profiles, founder role, RLS.
3. Solo timer, random-state scrambles, offline sync, Bluetooth compatibility.
4. Method cases and licensed algorithms plus simulator verification.
5. Server-authoritative live 1v1 state machine and WebRTC.
6. Ten-player double-elimination tournaments, champion ranks and full development testing.
