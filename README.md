# Neauro Vision AI

Futuristic AI product website with cinematic 3D visuals, GSAP motion, and React Three Fiber.

## Tech Stack

- React 19 + Vite + TypeScript
- Tailwind CSS v4
- GSAP + ScrollTrigger
- Three.js + React Three Fiber + Drei
- Framer Motion
- Zustand
- Lenis smooth scroll
- React Hook Form + Zod
- Shadcn-style UI primitives

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Scripts

| Command        | Description          |
|----------------|----------------------|
| `npm run dev`  | Start dev server     |
| `npm run build`| Production build     |
| `npm run preview` | Preview production build |

## Project Structure

```
src/
├── app/          # Router, providers, Zustand stores
├── components/   # UI, Three.js, effects, layout
├── features/     # splash, landing, auth
├── pages/        # Route pages
├── hooks/        # Custom hooks
├── animations/   # GSAP utilities
├── shaders/      # GLSL shaders
└── services/     # API layer
```

## Environment

Copy `.env.example` to `.env` and set `VITE_API_URL`.

## Features

- **Splash Screen** — Neural sphere, particles, GSAP logo reveal, loading bar
- **Landing Page** — Hero 3D scene, features, pinned showcase, card deck, pricing, FAQ
- **Auth** — Login (email/phone), multi-step signup with OTP
- **Global FX** — Lenis scroll, cursor glow, mouse follower, noise overlay, scroll progress
