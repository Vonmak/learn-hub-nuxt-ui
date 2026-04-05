# LearnHub

LearnHub is a **front-end learning platform** built with React and Vite. It implements catalog browsing, enrollment, checkout, lesson playback, progress and quizzes, messaging, instructor and admin dashboards, and profile flows. **There is no real backend**: authentication is simulated, course content lives in static data, and state is persisted in the browser with `localStorage`.

The UI was originally informed by a [Figma learning platform design](https://www.figma.com/design/PUhaZLLulLxZkS5hnOAqUx/Learning-platform-UI-design); this repository is a runnable implementation and extension of that experience.

## Tech stack

| Area | Choice |
|------|--------|
| Runtime | React 18 |
| Build | Vite 6 |
| Language | TypeScript syntax in `.tsx` / `.ts` (bundled by Vite) |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Routing | React Router 7 |
| UI | Mix of Radix UI primitives, MUI (`@mui/material`, icons), Lucide, Sonner toasts, and shared components under `src/app/components/ui` |

Path alias: `@` → `src` (see `vite.config.ts`).

## Requirements

- **Node.js** 18 or newer (recommended for Vite 6)
- **npm**, **pnpm**, or **yarn** for installs

The repo’s `package.json` includes a `pnpm.overrides` block; using **pnpm** matches that setup, but npm and yarn work for local development as well.

## Getting started

```bash
# install dependencies
npm install
# or: pnpm install

# dev server (default: http://localhost:5173)
npm run dev

# production build → dist/
npm run build
```

Preview of a production build (optional):

```bash
npx vite preview
```

## App routes

| Path | Purpose |
|------|---------|
| `/` | Home |
| `/courses` | Course catalog |
| `/course/:id` | Course detail, enrollment, reviews, curriculum |
| `/course/:id/lesson/:lessonId` | Lesson player (full-width; footer hidden) |
| `/my-learning` | Enrolled courses and progress |
| `/cart` | Cart and checkout (mock payment) |
| `/messages` | Conversations (demo threads + new messages) |
| `/profile` | User profile |
| `/instructor-signup` | Instructor signup flow |
| `/instructor/dashboard` | Instructor course management |
| `/admin` | Admin dashboard |
| `/about`, `/contact` | Marketing / contact |
| `*` | Not found |

## Mock authentication

Sign-in is **fake**: any password is accepted; the app picks a role from the **email** (and has fixed OAuth-style demos).

- **Admin**: sign in with email `admin@learnhub.com` → `admin` role.
- **Instructor**: email containing `instructor` (case-insensitive) → `instructor` role.
- **Student**: any other email → `student` role.
- **Google / GitHub** buttons in the auth dialog assign predefined demo users (still no real OAuth).

Session is stored under the key `lh_user` in `localStorage`.

## Persisted data (localStorage)

Application state (cart, enrollments, progress, orders, certificates, etc.) is saved with keys prefixed by `lh_`, for example:

- `lh_user` — current user (auth)
- `lh_enrolled`, `lh_cart`, `lh_wishlist`
- `lh_progress`, `lh_quizzes`, `lh_orders`, `lh_certs`, `lh_reviews`
- `lh_convs`, `lh_inst_courses`, `lh_notifs`

Clearing site data for this origin resets the demo.

## Project layout (high level)

```
src/
  main.tsx              # entry
  styles/               # global CSS (Tailwind)
  app/
    App.tsx             # router + providers
    components/         # layout, auth, modals, UI primitives
    context/
      AuthContext.tsx   # mock auth
      AppContext.tsx    # cart, learning, commerce, messages, notifications
    data/
      courses.ts        # courses, sections, lessons, coupons
    pages/              # route-level screens
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Production bundle to `dist/` (Vite; no separate `tsc` script in this repo) |

There is no `test` or `lint` script in `package.json` by default; add those if you introduce Vitest/ESLint in this project.

## License / usage

`package.json` marks the package as **private**. Treat this as a personal or internal UI prototype unless you add your own license and backend.
