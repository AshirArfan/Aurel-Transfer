# Aurel Transfers 🚘

Luxury chauffeur & intercity transfer platform (work‑in‑progress). This repository contains the marketing site plus an emerging multi‑step booking flow based on the supplied SRS and design system drafts.

## Tech Stack

| Layer                        | Choice                                    |
| ---------------------------- | ----------------------------------------- |
| Framework                    | Next.js 14 App Router                     |
| Language                     | TypeScript (strict)                       |
| Styling                      | Tailwind CSS (custom tokens)              |
| State                        | React Context (booking), lightweight i18n |
| Data / Auth (planned)        | Supabase                                  |
| Payments (planned)           | Stripe                                    |
| Forms / Validation (planned) | React Hook Form + Zod                     |

## Current Features

- Hero landing page (minimal marketing focus) with language switcher.
- Dynamic cities listing with search/filter & JSON‑LD SEO.
- City detail pages (famous places, intercity estimates).
- Early booking flow (service type → route/time → vehicle selection → extras → passenger details placeholder).
- Centralized marketing data module (`lib/marketingData.ts`).

## Project Structure

```
app/                    # Next.js app router (marketing + booking routes)
	(marketing)/          # Public marketing pages (home, cities, etc.)
	(booking)/book/       # Booking flow multi-step page
components/             # UI + booking + layout components
lib/                    # Types & static data
styles/                 # Tailwind globals & tokens
design.md               # Design system draft
aurel_transfers_srs.md  # Software requirements spec
```

## Quick Start

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Environment Variables

Copy `.env.example` to `.env` and fill in when services are integrated:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
```

These are not all required yet (placeholders for upcoming integration).

## Available Scripts

| Script          | Description               |
| --------------- | ------------------------- |
| `npm run dev`   | Start Next.js in dev mode |
| `npm run build` | Production build          |
| `npm start`     | Run built app             |
| `npm run lint`  | Lint (if configured)      |

## Booking Flow (WIP)

Implemented steps:

1. Service Type selection
2. Route & Time (requests quote via `/api/quote` placeholder)
3. Vehicle Selection (uses mocked response structure)
4. Extras (simplified toggles)
5. Passenger Details (form capture – no submission yet)

The context is defined in `components/booking/BookingContext.tsx`.

## Design System

- Tailwind tokens (colors, spacing) defined in `tailwind.config.cjs` & `styles/globals.css`.
- Pending: component primitives (Buttons, Cards) via shadcn/ui or custom abstractions.

## Roadmap

Short Term:

- [ ] Finalize booking UI steps (extras, passenger, payment)
- [ ] Integrate real quote calculation or API
- [ ] Add mobile navigation + accessibility audit
- [ ] Formalize design tokens & dark/light mode strategy

Mid Term:

- [ ] Supabase auth & profile management
- [ ] Stripe payment intent + secure confirmation
- [ ] Persist bookings & quotes
- [ ] Multi-language content expansion

Long Term:

- [ ] Fleet management & admin dashboard
- [ ] Real-time driver assignment integration
- [ ] Analytics & event tracking

## Contributing

1. Fork & clone
2. Create a branch: `feat/short-description`
3. Commit using conventional style (optional): `feat(booking): add passenger validation`
4. Open a PR with summary + screenshots (if UI)

## Coding Guidelines

- Prefer server components for static marketing content; isolate interactivity in client components.
- Keep booking state updates centralized in the context.
- Avoid premature abstraction—consolidate once a pattern repeats 3+ times.

## SEO

Structured data (JSON‑LD) added for organization, breadcrumbs (selected pages), and city item lists. Continue to expand with FAQ, service, and vehicle schema as content matures.

## License

Proprietary (default). Add an OSS license here if/when the project will be open-sourced.

## Status

Active development – not production ready.

---

Refer to `design.md` and `aurel_transfers_srs.md` for deeper functional and visual specifications.
