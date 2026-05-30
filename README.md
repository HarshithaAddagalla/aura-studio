# Aura Studio

An immersive, AI-powered **cinematic reel creation studio** for Instagram Reels,
TikTok, and YouTube Shorts. Not a basic editor — a creator studio that writes
your hook, scores your cut, grades your color, and narrates your story.

---

## Status

| Phase | Scope | State |
| ----- | ----- | ----- |
| **1** | Design system, app shell, cinematic homepage | ✅ Built |
| 2 | AI Reel Generator (studio, Remotion preview, AI Director) | 🔜 |
| 3 | Aesthetic preset system (10 presets) | 🔜 |
| 4 | Caption system (9 animated styles) | 🔜 |
| 5 | Audio system (Howler engine + mixer) | 🔜 |

Phase 1 ships the foundation everything else builds on: the full design-system
token layer, Tailwind theme, Zustand store (all slices), custom UI primitives, a
Three.js gold-dust hero, the collapsible shell (top nav / sidebar / AI drawer),
the dashboard, typed API routes (with mock fallbacks), and the Supabase schema.

---

## Tech stack

- **Next.js 15** (App Router, Server Components where appropriate)
- **React 18 + TypeScript** (strict)
- **TailwindCSS** — theme fully derived from `styles/design-system.ts`
- **Framer Motion** — transitions, micro-interactions
- **GSAP + @gsap/react** — staggered hero animation
- **Three.js** — particle background
- **Zustand** — global studio state
- **Supabase** — auth, database, storage, realtime
- **Howler.js** — audio engine _(Phase 5)_
- **Remotion / FFmpeg WASM** — render pipeline _(Phase 2)_
- **Claude API / ElevenLabs API** — AI script + voiceover _(Phase 2)_

> Remotion, FFmpeg WASM, the Anthropic SDK, and Howler are wired in their
> respective phases to keep the Phase 1 install lean. The API routes already
> degrade gracefully to deterministic mock data when keys are absent.

---

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in keys (optional for Phase 1)
npm run dev
```

Open <http://localhost:3000>.

Useful scripts:

```bash
npm run dev        # dev server
npm run build      # production build
npm run typecheck  # tsc --noEmit (strict)
npm run lint       # next lint
```

---

## Project structure

```
app/                 # routes, layout, API handlers
  api/ai/*           # analyze · hooks · captions (Claude, mock fallback)
  api/voiceover      # ElevenLabs proxy
components/
  shell/             # TopNav, Sidebar, AIAssistantDrawer, AppShell
  home/              # Hero, AestheticMarquee, RecentProjects
  three/             # ParticleField
  ui/                # custom primitives (no component libraries)
lib/                 # types, fonts, nav, utils, sample data
store/               # Zustand studioStore (project/timeline/ai/audio/ui)
styles/              # design-system.ts (single source of truth)
supabase/migrations/ # initial schema + RLS
```

---

## Design system

All color, type, spacing, radius, shadow, and motion tokens live in
`styles/design-system.ts`. `tailwind.config.ts` derives its palette from those
tokens and **replaces** Tailwind's default palette — only Aura tokens are
available as utilities (`bg-bg`, `text-gold`, `bg-gradient-aura`, …).

- **Display:** Cormorant Garamond · **Body:** Inter · **Mono:** JetBrains Mono
- Loaded via `next/font/google` in `lib/fonts.ts`

---

## Supabase

`supabase/migrations/0001_initial_schema.sql` defines `users`, `projects`,
`media_assets`, `audio_tracks`, and `exports` with row-level security scoped to
the owning user. Apply via `supabase db push` or the SQL editor.
